import { createFileRoute } from "@tanstack/react-router";
import { SustainabilityPage } from "@/components/sustainability-page";

export const Route = createFileRoute("/sostenibilitat")({
  staticData: { sitemap: true }, head: () => ({ meta: [{ title: "Sostenibilitat i ISO 14001 | Netgar" }, { name: "description", content: "Gestió ambiental certificada, control d’impactes i pràctiques responsables en cada servei professional." }, { property: "og:title", content: "Sostenibilitat i ISO 14001 | Netgar" }, { property: "og:description", content: "Gestió ambiental certificada, control d’impactes i pràctiques responsables en cada servei professional." }, { property: "og:url", content: "https://netgar-clean-control.lovable.app/sostenibilitat" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/sostenibilitat" }] }), component: SustainabilityPage });
