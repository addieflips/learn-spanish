// Security headers for every response (decision R21; Tarjeta 02 §16: CSP,
// X-Frame-Options, Referrer-Policy). Applied by the request middleware in
// src/start.ts (pages and server functions) and by netlify.toml (static files).
//
// The Content Security Policy allows only what the site loads:
//   - its own scripts, styles, images and server functions;
//   - Google Fonts (styles and font files);
//   - Firebase Authentication: the Google sign-in script and pop-up/iframe on
//     the project's auth domain, and the token APIs.
// Inline scripts stay allowed because the server-rendered pages hand their
// data to the browser in an inline script.

const FIREBASE_AUTH_DOMAIN = "https://sobremesa-61c71.firebaseapp.com";

export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://apis.google.com https://www.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: https://*.googleusercontent.com",
  "connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://www.googleapis.com https://apis.google.com",
  `frame-src ${FIREBASE_AUTH_DOMAIN} https://accounts.google.com`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

export const SECURITY_HEADERS: Record<string, string> = {
  "Content-Security-Policy": CONTENT_SECURITY_POLICY,
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  // The microphone stays available to the site itself for future speaking practice.
  "Permissions-Policy": "camera=(), geolocation=(), payment=(), usb=(), microphone=(self)",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
};

/**
 * The headers for this environment. The dev server needs its own live-reload
 * connection and inline modules, so there the policy is report-only: it is
 * still sent (and the tests check it) but does not block anything.
 */
export function securityHeaders(production: boolean): Record<string, string> {
  if (production) return SECURITY_HEADERS;
  const { "Content-Security-Policy": csp, "Strict-Transport-Security": _hsts, ...rest } = SECURITY_HEADERS;
  return { ...rest, "Content-Security-Policy-Report-Only": csp };
}
