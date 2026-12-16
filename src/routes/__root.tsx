/// <reference types="vite/client" />
import type { ReactNode } from "react";
import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { SiteFooter } from "~/components/SiteFooter";
import { AccountProvider } from "~/components/Account";
import { BottomTabs, SiteHeader } from "~/components/SiteHeader";
import { DEFAULT_UI_PREFS, UiPrefsContext, inSpanish } from "~/lib/ui-language";
import { getUiPrefs } from "~/server/functions";
import appCss from "~/styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sobremesa — Mexican Spanish, from the first letter" },
      {
        name: "description",
        content:
          "A complete course in Mexican Spanish for adults: short guided lessons from the alphabet up, one clear next step at a time, and a word bank with spaced review.",
      },
      { name: "theme-color", content: "#f4ece0" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
    ],
  }),
  // Interface language and tú/usted (D2). Kept until a setting changes
  // (Ajustes invalidates the router); a failure falls back to the defaults,
  // so no page ever fails because of it.
  loader: () => getUiPrefs().catch(() => DEFAULT_UI_PREFS),
  staleTime: Infinity,
  shellComponent: RootDocument,
  component: Outlet,
});

function RootDocument({ children }: { children: ReactNode }) {
  const prefs = Route.useLoaderData() ?? DEFAULT_UI_PREFS;
  return (
    <html lang={inSpanish(prefs) ? "es" : "en"}>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <div className="grain" />
        <UiPrefsContext.Provider value={prefs}>
          <AccountProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
            <BottomTabs />
          </AccountProvider>
        </UiPrefsContext.Provider>
        <Scripts />
      </body>
    </html>
  );
}
