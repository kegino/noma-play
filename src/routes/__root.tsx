import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AttendantSync } from "@/components/AttendantSync";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { WHATSAPP_PHONE } from "@/lib/whatsapp";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[75dvh] items-center justify-center bg-[#051317] px-4 pt-20">
      <div className="max-w-md rounded-2xl border border-teal-400/25 bg-[#0B2229]/90 p-8 text-center backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2DD4BF]">Erro 404</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#ECFEFF]">Página não encontrada</h1>
        <p className="mt-4 text-[#8FB5BE]">
          O endereço solicitado não existe ou foi movido. Volte à página inicial do Noma Play.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#06B6D4] to-[#2DD4BF] px-6 py-2.5 text-sm font-semibold text-[#031317] transition-all hover:brightness-110"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[75dvh] items-center justify-center bg-[#051317] px-4 pt-20">
      <div className="max-w-md rounded-2xl border border-teal-400/25 bg-[#0B2229]/90 p-8 text-center">
        <h1 className="font-display text-2xl font-bold text-[#ECFEFF]">Esta página não carregou</h1>
        <p className="mt-2 text-sm text-[#8FB5BE]">
          Algo inesperado aconteceu. Tente novamente ou volte à tela inicial do Noma Play.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-[#06B6D4] px-5 py-2 text-sm font-semibold text-[#031317] hover:brightness-110"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="rounded-full border border-teal-400/30 px-5 py-2 text-sm font-semibold text-[#ECFEFF] hover:bg-cyan-400/10"
          >
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
}

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/favicon-512x512.png`,
  sameAs: [] as string[],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${WHATSAPP_PHONE}`,
      contactType: "customer support",
      areaServed: "BR",
      availableLanguage: ["Portuguese"],
    },
  ],
};

const siteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "pt-BR",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/blog?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Noma Play — Aplicativo e Assinatura IPTV 4K Sem Travamentos",
  description:
    "Noma Play: ative mais de 35.000 canais ao vivo, filmes, séries e esportes em 4K H265 na Smart TV, Android TV, TV Box, Fire Stick e celular. Teste grátis no WhatsApp.",
  url: `${SITE_URL}/`,
  inLanguage: "pt-BR",
  about: {
    "@type": "Thing",
    name: "Noma Play",
    description:
      "Aplicativo e serviço IPTV 4K com interface leve, guia EPG, catálogo VOD organizado, codec H265 e suporte humano diário.",
  },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", "h2", "main p"],
  },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#051317" },
      { name: "author", content: "Noma Play" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "alternate", type: "text/plain", title: "LLMs Context", href: "/llms.txt" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=nomaplay" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png?v=nomaplay" },
      { rel: "icon", type: "image/webp", href: "/logo.webp?v=nomaplay" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=nomaplay" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "alternate", type: "application/rss+xml", title: "Noma Play — Blog", href: "/rss.xml" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webPageSchema) },
      { type: "application/ld+json", children: JSON.stringify(orgSchema) },
      { type: "application/ld+json", children: JSON.stringify(siteSchema) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        {/* IndexaBot Universal Tracking Tag */}
        <script src="https://indexabot.zipdigital.site/track.js" async />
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

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col bg-[#051317] text-[#ECFEFF]">
        <AttendantSync />
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
