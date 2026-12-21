import { createFileRoute } from "@tanstack/react-router";
import { AlturaPage } from "@/components/altura-page";

export const Route = createFileRoute("/serveis/treballs-altura")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Treballs en altura: neteja de façanes i vidres a Girona | Netgar" },
      { name: "description", content: "Neteja de façanes, vidres, murs cortina i murs en altura amb grues, braços ploma i plataformes elevadores. Personal format, EPIs i CAE en regla, a l'horari que necessitis." },
      { property: "og:title", content: "Neteja de vidres i treballs en altura | Netgar" },
      { property: "og:description", content: "Grues, braços ploma i plataformes elevadores amb personal format, EPIs i coordinació d'activitats empresarials." },
      { property: "og:url", content: "https://netgar.com/serveis/treballs-altura" }, { property: "og:type", content: "website" },
      { property: "og:image", content: "https://netgar.com/media/real/netgar-altura-facana-vidre.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/serveis/treballs-altura" }],
  }),
  component: AlturaPage,
});
