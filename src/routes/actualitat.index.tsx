import { createFileRoute } from "@tanstack/react-router";
import { ActualitatPage } from "@/components/actualitat-page";

export const Route = createFileRoute("/actualitat/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Actualitat | Netgar" },
      { name: "description", content: "Coneixement pràctic sobre higiene, normativa, qualitat i gestió ambiental." },
      { property: "og:title", content: "Actualitat | Netgar" },
      { property: "og:description", content: "Coneixement pràctic sobre higiene, normativa, qualitat i gestió ambiental." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/actualitat" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/actualitat" }],
  }),
  component: ActualitatPage,
});
