import { createFileRoute } from "@tanstack/react-router";
import { ConsultoriaPage } from "@/components/consultoria-page";

export const Route = createFileRoute("/consultoria")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Consultoria de neteja i compliment normatiu | Netgar" },
      { name: "description", content: "Auditem, planifiquem i millorem la neteja de la teva empresa: licitacions, ISO, IFS, BRC, APPCC i inspeccions sanitàries." },
      { property: "og:title", content: "Consultoria de neteja professional | Netgar" },
      { property: "og:description", content: "Assessorament tècnic per complir normatives, certificacions i requisits de licitació en neteja." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/consultoria" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/consultoria" }],
  }),
  component: ConsultoriaPage,
});
