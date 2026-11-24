// Firebase web app settings, from the Firebase console: Project settings →
// Your apps → Sobremesa web. These values are public identifiers (every
// visitor's browser receives them), so they are safe to commit. Sign-in stays
// hidden until projectId is filled in.
export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyCntsJ2OLqcqFujnBd1EyDLRfYVzZNpo0U",
  authDomain: "sobremesa-61c71.firebaseapp.com",
  projectId: "sobremesa-61c71",
  appId: "1:456778814159:web:f05380a0c4daf21e8cddba",
};

export const AUTH_ENABLED = FIREBASE_CONFIG.projectId !== "" && FIREBASE_CONFIG.apiKey !== "";
