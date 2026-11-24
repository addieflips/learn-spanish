// Server-only: checks a Firebase ID token without any secret key. Google signs
// the tokens; we verify the signature against Google's public keys and check
// that the token was issued for this project.
import { createRemoteJWKSet, jwtVerify } from "jose";
import { FIREBASE_CONFIG } from "~/lib/firebase-config";

const GOOGLE_KEYS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com"),
);

export interface VerifiedUser {
  uid: string;
  email: string | null;
}

export async function verifyFirebaseToken(idToken: string): Promise<VerifiedUser> {
  const projectId = FIREBASE_CONFIG.projectId;
  if (!projectId) throw new Error("Sign-in is not set up yet");
  const { payload } = await jwtVerify(idToken, GOOGLE_KEYS, {
    issuer: `https://securetoken.google.com/${projectId}`,
    audience: projectId,
    algorithms: ["RS256"],
  });
  const uid = payload.sub;
  if (!uid || typeof uid !== "string" || uid.length > 128) throw new Error("Invalid sign-in");
  const authTime = typeof payload.auth_time === "number" ? payload.auth_time : 0;
  if (authTime * 1000 > Date.now() + 60_000) throw new Error("Invalid sign-in");
  const email = typeof payload.email === "string" ? payload.email : null;
  return { uid, email };
}
