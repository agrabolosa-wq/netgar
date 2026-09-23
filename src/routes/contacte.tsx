import { createFileRoute } from "@tanstack/react-router";
import { ContactePage } from "@/components/contacte-page";

export const Route = createFileRoute("/contacte")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Contacte i treballa amb nosaltres | Netgar" },
      { name: "description", content: "Sol·licita una visita tècnica, demana el servei de consultoria de neteja o uneix-te a l'equip de Netgar a Olot, Girona." },
      { property: "og:title", content: "Contacte i treballa amb nosaltres | Netgar" },
      { property: "og:description", content: "Visita tècnica, consultoria i candidatures espontànies: parlem de com cuidar el teu espai." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/contacte" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/contacte" }],
  }),
  component: ContactePage,
});
