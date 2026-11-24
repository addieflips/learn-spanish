// Browser-only Firebase Auth. Loaded on demand so it never runs during server
// rendering and doesn't weigh down the first page load.
import type { Auth } from "firebase/auth";
import { AUTH_ENABLED, FIREBASE_CONFIG } from "./firebase-config";

let authPromise: Promise<Auth> | null = null;

export function loadAuth(): Promise<Auth> {
  if (!AUTH_ENABLED) return Promise.reject(new Error("Sign-in is not set up yet"));
  if (!authPromise) {
    authPromise = (async () => {
      const [{ initializeApp, getApps }, { getAuth }] = await Promise.all([
        import("firebase/app"),
        import("firebase/auth"),
      ]);
      const app = getApps()[0] ?? initializeApp(FIREBASE_CONFIG);
      const auth = getAuth(app);
      auth.useDeviceLanguage();
      return auth;
    })();
  }
  return authPromise;
}

/** Plain-English messages for the Firebase errors people actually hit. */
export function authErrorMessage(error: unknown): string {
  const code = typeof error === "object" && error && "code" in error ? String((error as { code: unknown }).code) : "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "That email and password don't match an account.";
    case "auth/email-already-in-use":
      return "There's already an account with that email. Sign in instead.";
    case "auth/invalid-email":
      return "That email address doesn't look right.";
    case "auth/weak-password":
      return "Use a password of at least 6 characters.";
    case "auth/too-many-requests":
      return "Too many tries. Wait a minute and try again.";
    case "auth/network-request-failed":
      return "No connection. Check your internet and try again.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "";
    case "auth/popup-blocked":
      return "Your browser blocked the Google window. Allow pop-ups for this site and try again.";
    case "auth/unauthorized-domain":
      return "This site isn't on the Firebase authorized domains list yet.";
    case "auth/operation-not-allowed":
      return "This sign-in method isn't switched on in Firebase yet.";
    default:
      console.warn("Sign-in error", code || error);
      return "Sign-in didn't work. Please try again.";
  }
}
