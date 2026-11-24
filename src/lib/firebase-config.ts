// Firebase web app settings, from the Firebase console: Project settings →
// Your apps → Sobremesa web. These values are public identifiers (every
// visitor's browser receives them), so they are safe to commit. Sign-in stays
// hidden until projectId is filled in.
export const FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: "",
};

export const AUTH_ENABLED = FIREBASE_CONFIG.projectId !== "" && FIREBASE_CONFIG.apiKey !== "";
