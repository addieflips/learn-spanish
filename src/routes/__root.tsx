/// <reference types="vite/client" />
import type { ReactNode } from "react";
import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { SiteFooter } from "~/components/SiteFooter";
import { AccountProvider } from "~/components/Account";
import { BottomTabs, SiteHeader } from "~/components/SiteHeader";
import appCss from "~/styles.css?url";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=Spline+Sans+Mono:wght@300..600&display=swap";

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
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: FONTS },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
    ],
  }),
  shellComponent: RootDocument,
  component: Outlet,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <div className="grain" />
        <AccountProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <BottomTabs />
        </AccountProvider>
        <Scripts />
      </body>
    </html>
  );
}
