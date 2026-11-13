import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LanguageProvider, useLanguage } from "../lib/i18n";
import { Button } from "../components/ui/button";
import { Header, Footer } from "../components/site-shell";
import { CookieConsent } from "../components/cookie-consent";
import { ScrollMotion } from "../components/scroll-motion";

function NotFoundComponent() {
  const { lang } = useLanguage();
  const ca = lang === "ca";
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="title-xs mt-4 text-foreground">{ca ? "Pàgina no trobada" : "Página no encontrada"}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {ca ? "La pàgina que busques no existeix o s'ha mogut." : "La página que buscas no existe o se ha movido."}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {ca ? "Torna a l'inici" : "Volver al inicio"}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  const { lang } = useLanguage();
  const ca = lang === "ca";
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="title-xs text-foreground">
          {ca ? "No s'ha pogut carregar la pàgina" : "No se ha podido cargar la página"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {ca ? "Hi ha hagut un problema. Pots tornar-ho a provar o tornar a l'inici." : "Ha ocurrido un problema. Puedes volver a intentarlo o volver al inicio."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {ca ? "Torna-ho a provar" : "Volver a intentarlo"}
          </Button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {ca ? "Torna a l'inici" : "Volver al inicio"}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Netgar" },
      { property: "og:site_name", content: "Netgar" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Netgar",
          description:
            "Empresa de neteja professional i consultoria d'higiene industrial amb seu a Olot, Girona.",
          url: "https://netgar-clean-control.lovable.app",
          telephone: "+34972266129",
          email: "netgar@netgar.com",
          image: "https://netgar-clean-control.lovable.app/favicon.png",
          address: {
            "@type": "PostalAddress",
            streetAddress: "C/ Terrassa 31",
            postalCode: "17800",
            addressLocality: "Olot",
            addressRegion: "Girona",
            addressCountry: "ES",
          },
          areaServed: ["Olot", "Garrotxa", "Girona", "Gironès", "Pla de l'Estany", "Ripollès", "Selva", "Alt Empordà", "Baix Empordà", "Osona", "Catalunya"].map((name) => ({ "@type": "AdministrativeArea", name })),
          sameAs: [
            "https://es.linkedin.com/company/netgar",
            "https://www.instagram.com/netgar_oficial/",
          ],
        }),
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ca">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const isAdmin = useRouterState({ select: (s) => s.location.pathname.startsWith("/admin") });

  return (
    <QueryClientProvider client={queryClient}><LanguageProvider>{isAdmin ? <Outlet /> : <><ScrollMotion/><Header/><main><Outlet /></main><Footer/><CookieConsent/></>}</LanguageProvider></QueryClientProvider>
  );
}
