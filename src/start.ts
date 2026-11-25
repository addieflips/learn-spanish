// TanStack Start instance: global request middleware that adds the security
// headers (src/lib/security-headers.ts) to every page and server-function
// response.
import { createMiddleware, createStart } from "@tanstack/react-start";
import { securityHeaders } from "~/lib/security-headers";

const withSecurityHeaders = createMiddleware({ type: "request" }).server(async ({ next }) => {
  const result = await next();
  const headers = securityHeaders(process.env.NODE_ENV === "production");
  for (const [name, value] of Object.entries(headers)) {
    if (!result.response.headers.has(name)) result.response.headers.set(name, value);
  }
  return result;
});

export const startInstance = createStart(() => ({ requestMiddleware: [withSecurityHeaders] }));
