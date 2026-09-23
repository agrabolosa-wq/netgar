import { createFileRoute } from "@tanstack/react-router";
import { MetodeNetgarPage } from "@/components/metode-netgar-page";

export const Route = createFileRoute("/metode-netgar")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Mètode Netgar | Qualitat i control de neteja" },
      { name: "description", content: "Descobreix com Netgar analitza, planifica, executa, supervisa i millora cada servei de neteja professional." },
      { property: "og:title", content: "Mètode Netgar | Qualitat i control de neteja" },
      { property: "og:description", content: "Un mètode rigorós per resoldre necessitats de neteja, garantir la continuïtat i millorar cada servei." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/metode-netgar" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/metode-netgar" }],
  }),
  component: MetodeNetgarPage,
});
