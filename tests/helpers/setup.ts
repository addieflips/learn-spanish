// Stand-in for the request cookies TanStack Start reads on the server, so
// server code can be called directly from tests as one browser would.
import { vi } from "vitest";

export const cookieJar = new Map<string, string>();
/** Request headers the server code sees (e.g. the client's address). */
export const requestHeaders = new Map<string, string>();
/** The status the server code last set on its response. */
export const responseStatus = { value: 200 };

vi.mock("@tanstack/react-start/server", () => ({
  getCookie: (name: string) => cookieJar.get(name),
  setCookie: (name: string, value: string) => {
    cookieJar.set(name, value);
  },
  deleteCookie: (name: string) => {
    cookieJar.delete(name);
  },
  getRequestHeader: (name: string) => requestHeaders.get(name.toLowerCase()),
  setResponseStatus: (status: number) => {
    responseStatus.value = status;
  },
}));

/** Act as a brand-new browser with no cookies. */
export function newBrowser() {
  cookieJar.clear();
  requestHeaders.clear();
  responseStatus.value = 200;
}
