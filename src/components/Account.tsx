import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "@tanstack/react-router";
import type { User } from "firebase/auth";
import { authErrorMessage, loadAuth } from "~/lib/firebase-client";
import { AUTH_ENABLED } from "~/lib/firebase-config";
import { signIn as linkAccount, signOut as unlinkAccount } from "~/server/functions";
import { useEs, useT } from "~/lib/ui-language";

// Account and sign-in. Per the Foundation blueprint §9.5 rule 1, the account
// lives in Me → Ajustes, not in a header menu; the provider below keeps the
// account linked on every page.

type Mode = "signin" | "signup" | "reset";

interface AccountState {
  /** Sign-in is configured for this site. */
  enabled: boolean;
  /** Firebase has said whether someone is signed in. */
  ready: boolean;
  user: User | null;
  /** Signed in with Firebase, but the server could not link this browser's progress. */
  linkFailed: boolean;
  retryLink: () => Promise<void>;
  signOut: () => Promise<void>;
  /**
   * After "delete everything": removes the Firebase sign-in record if the
   * browser may (a recent sign-in), otherwise just signs out.
   */
  forgetSignIn: () => Promise<"none" | "deleted" | "signed-out">;
}

const AccountContext = createContext<AccountState>({
  enabled: false,
  ready: false,
  user: null,
  linkFailed: false,
  retryLink: async () => {},
  signOut: async () => {},
  forgetSignIn: async () => "none",
});

export const useAccount = () => useContext(AccountContext);

/**
 * Keeps the server pointed at the signed-in account on every page (not only
 * on Me → Ajustes): signing in links this browser to the account, so progress
 * follows the account to any device.
 */
export function AccountProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [linkFailed, setLinkFailed] = useState(false);
  const linkedUid = useRef<string | null>(null);

  useEffect(() => {
    if (!AUTH_ENABLED) return;
    let unsubscribe = () => {};
    let cancelled = false;
    void loadAuth()
      .then(async (auth) => {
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
      })
      .catch((error) => {
        // Sign-in could not load (offline, blocked script). Progress still saves to this browser.
        console.error("[sobremesa] sign-in could not load", error);
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [router]);

  const value = useMemo<AccountState>(
    () => ({
      enabled: AUTH_ENABLED,
      ready,
      user,
      linkFailed,
      retryLink: async () => {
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
      },
      signOut: async () => {
        const [{ signOut }, auth] = await Promise.all([import("firebase/auth"), loadAuth()]);
        await signOut(auth);
        linkedUid.current = null;
        await unlinkAccount();
        await router.invalidate();
      },
      forgetSignIn: async () => {
        if (!AUTH_ENABLED || !user) return "none";
        const [{ deleteUser, signOut }, auth] = await Promise.all([import("firebase/auth"), loadAuth()]);
        linkedUid.current = null;
        try {
          await deleteUser(user);
          return "deleted";
        } catch (error) {
          // Firebase only lets a browser delete a sign-in made recently; otherwise sign out.
          console.warn("[sobremesa] the sign-in record could not be deleted from this browser", error);
          await signOut(auth);
          return "signed-out";
        }
      },
    }),
    [ready, user, linkFailed, router],
  );

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}

/** The account section of Me → Ajustes: sign in when signed out; who you are and sign out when signed in. */
export function AccountPanel() {
  const t = useT();
  const { enabled, ready, user, linkFailed, retryLink, signOut } = useAccount();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!enabled) {
    return (
      <p className="text-ink-soft">
        {t("Accounts aren't switched on for this site yet. Your progress is saved to this browser.", [
          "Las cuentas aún no están activadas en este sitio. Tu progreso se guarda en este navegador.",
          "Las cuentas aún no están activadas en este sitio. Su progreso se guarda en este navegador.",
        ])}
      </p>
    );
  }

  if (!ready) {
    return (
      <div aria-busy="true" aria-label={t("Checking whether you're signed in", ["Comprobando si iniciaste sesión", "Comprobando si inició sesión"])}>
        <div className="h-4 w-48 animate-pulse rounded bg-paper-deep" />
        <div className="mt-4 h-10 w-36 animate-pulse rounded-full bg-paper-deep/70" />
      </div>
    );
  }

  if (!user) {
    return (
      <div>
        <p className="font-medium text-ink">{t("You're not signed in", ["No has iniciado sesión", "No ha iniciado sesión"])}</p>
        <p className="mt-1.5 max-w-lg text-ink-soft">
          {t(
            "Your progress is saved to this browser. Sign in to keep it in an account, so it follows you to your phone and any computer. What you've studied here comes with you.",
            [
              "Tu progreso se guarda en este navegador. Inicia sesión para guardarlo en una cuenta, así te acompaña al teléfono y a cualquier computadora. Lo que has estudiado aquí se va contigo.",
              "Su progreso se guarda en este navegador. Inicie sesión para guardarlo en una cuenta, así lo acompaña al teléfono y a cualquier computadora. Lo que ha estudiado aquí se va con usted.",
            ],
          )}
        </p>
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-ink px-6 py-2.5 text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          {t("Sign in or create an account", ["Inicia sesión o crea una cuenta", "Inicie sesión o cree una cuenta"])}
        </button>
        <SignInDialog dialogRef={dialogRef} />
      </div>
    );
  }

  const label = user.displayName || user.email || t("Your account", ["Tu cuenta", "Su cuenta"]);
  return (
    <div>
      <p className="eyebrow text-ink-faint">{t("Signed in as", "Sesión iniciada como")}</p>
      <p className="mt-1 break-all text-[1.02rem] text-ink">{user.email ?? label}</p>
      {linkFailed ? (
        <div role="alert" className="mt-4 max-w-lg rounded-[3px] border border-terracotta/40 bg-terracotta/10 px-4 py-3">
          <p className="text-[0.92rem] text-ink">
            {t("You're signed in, but we couldn't connect your progress to this account yet. Answers still save to this browser.", [
              "Iniciaste sesión, pero aún no pudimos conectar tu progreso a esta cuenta. Las respuestas se siguen guardando en este navegador.",
              "Inició sesión, pero aún no pudimos conectar su progreso a esta cuenta. Las respuestas se siguen guardando en este navegador.",
            ])}
          </p>
          <button
            type="button"
            onClick={() => void retryLink()}
            className="mt-2 min-h-[44px] text-[0.92rem] text-terracotta underline underline-offset-4"
          >
            {t("Try again", ["Inténtalo de nuevo", "Inténtelo de nuevo"])}
          </button>
        </div>
      ) : (
        <p className="mt-2 text-ink-soft">{t("Your progress is saved to this account on every device.", ["Tu progreso se guarda en esta cuenta en todos tus dispositivos.", "Su progreso se guarda en esta cuenta en todos sus dispositivos."])}</p>
      )}
      {error ? (
        <p role="alert" className="mt-3 text-[0.9rem] text-terracotta">
          {error}
        </p>
      ) : null}
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError("");
          try {
            await signOut();
          } catch (e) {
            console.error("[sobremesa] signing out failed", e);
            setError(t("We couldn't sign you out just now. Please try again in a moment.", ["No pudimos cerrar tu sesión ahora. Inténtalo de nuevo en un momento.", "No pudimos cerrar su sesión ahora. Inténtelo de nuevo en un momento."]));
          } finally {
            setBusy(false);
          }
        }}
        className="mt-5 inline-flex min-h-[44px] items-center rounded-full border border-rule px-6 py-2.5 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink disabled:opacity-60"
      >
        {busy ? t("Signing out…", "Cerrando sesión…") : t("Sign out", "Cerrar sesión")}
      </button>
    </div>
  );
}

function SignInDialog({ dialogRef }: { dialogRef: React.RefObject<HTMLDialogElement | null> }) {
  const es = useEs();
  const t = useT();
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
        setNotice(t("Check your email for a link to set a new password.", ["Revisa tu email: te llegará un enlace para poner una contraseña nueva.", "Revise su email: le llegará un enlace para poner una contraseña nueva."]));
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

  const title =
    mode === "signup"
      ? t("Create an account", ["Crea una cuenta", "Cree una cuenta"])
      : mode === "reset"
        ? t("Reset your password", ["Cambia tu contraseña", "Cambie su contraseña"])
        : t("Sign in", "Iniciar sesión");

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
            <p className="eyebrow text-terracotta">{es(["Tu cuenta", "Su cuenta"])}</p>
            <h2 id="signin-title" className="display mt-1.5 text-[1.9rem] leading-none">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label={t("Close", "Cerrar")}
            className="-mr-2 flex h-8 w-8 items-center justify-center rounded-full text-ink-faint hover:bg-paper-deep hover:text-ink"
          >
            ×
          </button>
        </div>
        <p className="mt-3 text-[0.9rem] text-ink-soft">
          {t(
            "Save your progress to an account so it follows you to your phone and any computer. What you've studied in this browser comes with you.",
            [
              "Guarda tu progreso en una cuenta para que te acompañe al teléfono y a cualquier computadora. Lo que has estudiado en este navegador se va contigo.",
              "Guarde su progreso en una cuenta para que lo acompañe al teléfono y a cualquier computadora. Lo que ha estudiado en este navegador se va con usted.",
            ],
          )}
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
              {t("Continue with Google", ["Sigue con Google", "Siga con Google"])}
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
              {t("Password", "Contraseña")}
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
            {busy
              ? t("One moment…", "Un momento…")
              : mode === "signup"
                ? t("Create account", "Crear cuenta")
                : mode === "reset"
                  ? t("Send reset link", "Enviar enlace")
                  : t("Sign in", "Iniciar sesión")}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap justify-between gap-2 text-[0.85rem]">
          {mode === "signin" ? (
            <>
              <button type="button" className="text-ink-soft underline-offset-4 hover:underline" onClick={() => setMode("signup")}>
                {t("New here? Create an account", ["¿Eres nuevo? Crea una cuenta", "¿Es nuevo? Cree una cuenta"])}
              </button>
              <button type="button" className="text-ink-faint underline-offset-4 hover:underline" onClick={() => setMode("reset")}>
                {t("Forgot password?", ["¿Olvidaste la contraseña?", "¿Olvidó la contraseña?"])}
              </button>
            </>
          ) : (
            <button type="button" className="text-ink-soft underline-offset-4 hover:underline" onClick={() => setMode("signin")}>
              {t("Back to sign in", "Volver a iniciar sesión")}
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
