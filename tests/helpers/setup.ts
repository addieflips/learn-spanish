// Stand-in for the request cookies TanStack Start reads on the server, so
// server code can be called directly from tests as one browser would.
import { vi } from "vitest";

export const cookieJar = new Map<string, string>();

vi.mock("@tanstack/react-start/server", () => ({
  getCookie: (name: string) => cookieJar.get(name),
  setCookie: (name: string, value: string) => {
    cookieJar.set(name, value);
  },
  deleteCookie: (name: string) => {
    cookieJar.delete(name);
  },
}));

/** Act as a brand-new browser with no cookies. */
export function newBrowser() {
  cookieJar.clear();
}
