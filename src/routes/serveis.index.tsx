import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage, type DirectoryEntry } from "@/components/directory-page";
import sales from "@/assets/netgar-lab-mujer-lis.jpg";
import solar from "@/assets/netgar-sustainability-hero-mujer-lis.jpg";
import altura from "@/assets/home-technical-clean.jpg";
import confinats from "@/assets/netgar-method-continuity.jpg";
import maquinaria from "@/assets/netgar-method-quality.jpg";

const ENTRIES: DirectoryEntry[] = [
  { to: "/serveis/sales-blanques", image: sales, title: { ca: "Sales blanques", es: "Salas blancas" }, text: { ca: "Entorns controlats amb POEs, rotació de desinfectants i traçabilitat completa.", es: "Entornos controlados con PNTs, rotación de desinfectantes y trazabilidad completa." } },
  { to: "/serveis/plaques-solars", image: solar, title: { ca: "Plaques solars", es: "Placas solares" }, text: { ca: "Neteja fotovoltaica amb aigua osmotitzada, sense abrasius i amb informe fotogràfic.", es: "Limpieza fotovoltaica con agua osmotizada, sin abrasivos y con informe fotográfico." } },
  { to: "/serveis/treballs-altura", image: altura, title: { ca: "Serveis d'altura", es: "Servicios de alturas" }, text: { ca: "Façanes, vidres, cobertes i estructures amb tècnics certificats en treballs verticals.", es: "Fachadas, cristales, cubiertas y estructuras con técnicos certificados en trabajos verticales." } },
  { to: "/serveis/espais-confinats", image: confinats, title: { ca: "Espais confinats", es: "Espacios confinados" }, text: { ca: "Dipòsits, sitges i fosses amb permís d'entrada, mesurament i vigilància exterior.", es: "Depósitos, silos y fosos con permiso de entrada, medición y vigilancia exterior." } },
  { to: "/serveis/maquinaria", image: maquinaria, title: { ca: "Maquinària especialitzada", es: "Maquinaria especializada" }, text: { ca: "Fregadores, hidropressió, aspiració industrial i tractament de paviments.", es: "Fregadoras, hidropresión, aspiración industrial y tratamiento de pavimentos." } },
];

export const Route = createFileRoute("/serveis/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Serveis tècnics de neteja especialitzada | Netgar" },
      { name: "description", content: "Sales blanques, plaques solars, treballs en altura, espais confinats i maquinària especialitzada amb protocols i seguretat." },
      { property: "og:title", content: "Serveis tècnics de neteja | Netgar" },
      { property: "og:description", content: "Intervencions tècniques amb personal format, procediments escrits i informes de servei." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/serveis" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/serveis" }],
  }),
  component: () => (
    <DirectoryPage
      kicker={{ ca: "Netgar · Serveis tècnics", es: "Netgar · Servicios técnicos" }}
      title={{ ca: "Quan la neteja és una intervenció tècnica.", es: "Cuando la limpieza es una intervención técnica." }}
      intro={{ ca: "Equips formats, maquinària pròpia i procediments escrits per als treballs que no es resolen amb una neteja convencional.", es: "Equipos formados, maquinaria propia y procedimientos escritos para los trabajos que no se resuelven con una limpieza convencional." }}
      entries={ENTRIES}
    />
  ),
});
