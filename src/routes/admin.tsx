import { createFileRoute } from "@tanstack/react-router";
import { AdminApp } from "@/components/admin/admin-app";

export const Route = createFileRoute("/admin")({
  ssr: false,
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Administració | Netgar" },
      { name: "description", content: "Zona privada d'administració de Netgar." },
      { property: "og:title", content: "Administració | Netgar" },
      { property: "og:description", content: "Zona privada d'administració de Netgar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminApp,
});
