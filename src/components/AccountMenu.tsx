import { useEffect, useRef, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import type { User } from "firebase/auth";
import { authErrorMessage, loadAuth } from "~/lib/firebase-client";
import { AUTH_ENABLED } from "~/lib/firebase-config";
import { signIn as linkAccount, signOut as unlinkAccount } from "~/server/functions";

type Mode = "signin" | "signup" | "reset";

/**
 * Header control: "Sign in" when signed out, the account's initial when
 * signed in. Signing in links this browser to the account on the server, so
 * progress follows the account to any device.
 */
export function AccountMenu() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  /** Signed in with Firebase, but the server could not link this browser's progress. */
  const [linkFailed, setLinkFailed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const linkedUid = useRef<string | null>(null);

  useEffect(() => {
    if (!AUTH_ENABLED) return;
    let unsubscribe = () => {};
    let cancelled = false;
    void loadAuth().then(async (auth) => {
      const { onAuthStateChanged } = await import("firebase/auth");
      if (cancelled) return;
      unsubscribe = onAuthStateChanged(auth, async (next) => {
        setUser(next);
        setReady(true);
        // Make sure the server points this browser at the account once per page load.
        if (next && linkedUid.current !== next.uid) {
          linkedUid.current = next.uid;
          try {
            const result = await linkAccount({ data: { idToken: await next.getIdToken() } });
            setLinkFailed(false);
            if (result.switched) await router.invalidate();
          } catch (error) {
            console.error("[sobremesa] linking the account failed", error);
            linkedUid.current = null;
            setLinkFailed(true);
          }
        }
      });
    });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [router]);

  if (!AUTH_ENABLED) return null;

  async function handleSignOut() {
    setMenuOpen(false);
    const [{ signOut }, auth] = await Promise.all([import("firebase/auth"), loadAuth()]);
    await signOut(auth);
    linkedUid.current = null;
    await unlinkAccount();
    await router.invalidate();
  }

  async function retryLink() {
    if (!user) return;
    try {
      const result = await linkAccount({ data: { idToken: await user.getIdToken() } });
      linkedUid.current = user.uid;
      setLinkFailed(false);
      if (result.switched) await router.invalidate();
    } catch (error) {
      console.error("[sobremesa] linking the account failed", error);
      setLinkFailed(true);
    }
  }

  const buttonClass =
    "whitespace-nowrap rounded-full border border-rule px-2.5 py-1.5 text-[0.88rem] sm:text-[0.9rem] text-ink-soft transition-colors hover:border-ink-faint hover:text-ink sm:px-3.5";

  if (!ready) return <span className="inline-block h-8 w-9 sm:w-[72px]" aria-hidden="true" />;

  if (!user) {
    return (
      <>
        <button
          type="button"
          aria-label="Sign in"
          className={`${buttonClass} flex items-center`}
          onClick={() => dialogRef.current?.showModal()}
        >
          <svg viewBox="0 0 20 20" className="h-[17px] w-[17px] sm:hidden" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="10" cy="7" r="3.2" />
            <path d="M3.8 17c.9-3.1 3.3-4.8 6.2-4.8s5.3 1.7 6.2 4.8" strokeLinecap="round" />
          </svg>
          <span className="hidden sm:inline">Sign in</span>
        </button>
        <SignInDialog dialogRef={dialogRef} />
      </>
    );
  }

  const label = user.displayName || user.email || "Your account";
  return (
    <div className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-label={`Account: ${label}${linkFailed ? " (progress not connected)" : ""}`}
        onClick={() => setMenuOpen((open) => !open)}
        className="relative flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[0.85rem] font-medium text-paper"
      >
        {label.trim().charAt(0).toUpperCase()}
        {linkFailed ? (
          <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border border-paper bg-terracotta" />
        ) : null}
      </button>
      {menuOpen ? (
        <div
          role="menu"
          className="absolute right-0 top-10 z-50 w-64 rounded-[4px] border border-rule bg-card p-4 text-ink shadow-[0_24px_40px_-24px_rgba(36,28,21,0.5)]"
        >
          <p className="eyebrow text-ink-faint">Signed in</p>
          <p className="mt-1 truncate text-[0.92rem]">{user.email ?? label}</p>
          {linkFailed ? (
            <div role="alert" className="mt-2 rounded-[3px] border border-terracotta/40 bg-terracotta/10 px-3 py-2">
              <p className="text-[0.82rem] text-ink">
                You're signed in, but we couldn't connect your progress to this account yet. Answers still save to
                this browser.
              </p>
              <button
                type="button"
                role="menuitem"
                onClick={() => void retryLink()}
                className="mt-2 text-[0.82rem] text-terracotta underline underline-offset-4"
              >
                Try again
              </button>
            </div>
          ) : (
            <p className="mt-2 text-[0.82rem] text-ink-soft">Your progress is saved to this account on every device.</p>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => void handleSignOut()}
            className="mt-4 w-full rounded-full border border-rule px-4 py-2 text-[0.9rem] text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
          >
            Sign out
          </button>
        </div>
      ) : null}
    </div>
  );
}

function SignInDialog({ dialogRef }: { dialogRef: React.RefObject<HTMLDialogElement | null> }) {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function close() {
    dialogRef.current?.close();
    setError("");
    setNotice("");
    setPassword("");
  }

  async function withGoogle() {
    setBusy(true);
    setError("");
    try {
      const [{ GoogleAuthProvider, signInWithPopup }, auth] = await Promise.all([import("firebase/auth"), loadAuth()]);
      await signInWithPopup(auth, new GoogleAuthProvider());
      close();
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  async function withEmail(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const [fb, auth] = await Promise.all([import("firebase/auth"), loadAuth()]);
      if (mode === "reset") {
        await fb.sendPasswordResetEmail(auth, email);
        setNotice("Check your email for a link to set a new password.");
        setMode("signin");
      } else if (mode === "signup") {
        await fb.createUserWithEmailAndPassword(auth, email, password);
        close();
      } else {
        await fb.signInWithEmailAndPassword(auth, email, password);
        close();
      }
    } catch (e) {
      setError(authErrorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  const title = mode === "signup" ? "Create an account" : mode === "reset" ? "Reset your password" : "Sign in";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="signin-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="m-auto w-[min(92vw,400px)] rounded-[6px] border border-rule bg-card p-0 text-ink shadow-[0_40px_80px_-40px_rgba(36,28,21,0.7)] backdrop:bg-ink/40 backdrop:backdrop-blur-[2px]"
    >
      <div className="px-6 pb-6 pt-6 sm:px-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-terracotta">Tu cuenta</p>
            <h2 id="signin-title" className="display mt-1.5 text-[1.9rem] leading-none">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="-mr-2 flex h-8 w-8 items-center justify-center rounded-full text-ink-faint hover:bg-paper-deep hover:text-ink"
          >
            ×
          </button>
        </div>
        <p className="mt-3 text-[0.9rem] text-ink-soft">
          Save your progress to an account so it follows you to your phone and any computer. What you've studied in
          this browser comes with you.
        </p>

        {mode !== "reset" ? (
          <>
            <button
              type="button"
              disabled={busy}
              onClick={() => void withGoogle()}
              className="mt-5 flex w-full items-center justify-center gap-3 rounded-full border border-rule bg-paper px-5 py-2.5 text-[0.95rem] transition-colors hover:border-ink-faint disabled:opacity-60"
            >
              <GoogleMark />
              Continue with Google
            </button>
            <div className="my-5 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-faint">
              <span className="h-px flex-1 bg-rule" />o con email<span className="h-px flex-1 bg-rule" />
            </div>
          </>
        ) : null}

        <form onSubmit={(e) => void withEmail(e)} className={`flex flex-col gap-3 ${mode === "reset" ? "mt-5" : ""}`}>
          <label className="flex flex-col gap-1.5 text-[0.85rem] text-ink-soft">
            Email
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-[3px] border border-rule bg-paper px-3 py-2.5 text-[0.95rem] text-ink focus:border-ink focus:outline-none"
            />
          </label>
          {mode !== "reset" ? (
            <label className="flex flex-col gap-1.5 text-[0.85rem] text-ink-soft">
              Password
              <input
                type="password"
                required
                minLength={6}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-[3px] border border-rule bg-paper px-3 py-2.5 text-[0.95rem] text-ink focus:border-ink focus:outline-none"
              />
            </label>
          ) : null}
          {error ? (
            <p role="alert" className="text-[0.85rem] text-terracotta">
              {error}
            </p>
          ) : null}
          {notice ? <p className="text-[0.85rem] text-olive">{notice}</p> : null}
          <button
            type="submit"
            disabled={busy}
            className="mt-1 rounded-full bg-ink px-5 py-2.5 text-[0.95rem] text-paper transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {busy ? "One moment…" : mode === "signup" ? "Create account" : mode === "reset" ? "Send reset link" : "Sign in"}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap justify-between gap-2 text-[0.85rem]">
          {mode === "signin" ? (
            <>
              <button type="button" className="text-ink-soft underline-offset-4 hover:underline" onClick={() => setMode("signup")}>
                New here? Create an account
              </button>
              <button type="button" className="text-ink-faint underline-offset-4 hover:underline" onClick={() => setMode("reset")}>
                Forgot password?
              </button>
            </>
          ) : (
            <button type="button" className="text-ink-soft underline-offset-4 hover:underline" onClick={() => setMode("signin")}>
              Back to sign in
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-[18px] w-[18px]" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
