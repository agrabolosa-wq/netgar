import { createFileRoute } from "@tanstack/react-router";
import { TeamPage } from "@/components/team-page";

export const Route = createFileRoute("/qui-som")({
  staticData: { sitemap: true }, head: () => ({ meta: [{ title: "L'equip i la història | Netgar" }, { name: "description", content: "Coneix la història, l'equip i la visió de Netgar: trenta anys de neteja professional, qualitat, persones i compromís ambiental." }, { property: "og:title", content: "L'equip i la història | Netgar" }, { property: "og:description", content: "Coneix la història, l'equip i la visió de Netgar: trenta anys de neteja professional, qualitat, persones i compromís ambiental." }, { property: "og:url", content: "https://netgar-clean-control.lovable.app/qui-som" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/qui-som" }] }), component: TeamPage });
