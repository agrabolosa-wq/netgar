import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage, type DirectoryEntry } from "@/components/directory-page";
const industries = "https://images.pexels.com/photos/236705/pexels-photo-236705.jpeg?auto=compress&cs=tinysrgb&w=1600";
const oficines = "https://images.pexels.com/photos/7141029/pexels-photo-7141029.jpeg?auto=compress&cs=tinysrgb&w=1600";
const establiments = "https://images.pexels.com/photos/6375553/pexels-photo-6375553.jpeg?auto=compress&cs=tinysrgb&w=1600";
const publics = "https://images.pexels.com/photos/6345058/pexels-photo-6345058.jpeg?auto=compress&cs=tinysrgb&w=1600";

const ENTRIES: DirectoryEntry[] = [
  { to: "/sectors/industries", image: industries, title: { ca: "Indústries", es: "Industrias" }, text: { ca: "Plantes de producció, magatzems i zones tècniques amb torns adaptats i registres auditables.", es: "Plantas de producción, almacenes y zonas técnicas con turnos adaptados y registros auditables." } },
  { to: "/sectors/oficines", image: oficines, title: { ca: "Oficines", es: "Oficinas" }, text: { ca: "Neteja discreta i constant per a oficines, despatxos i espais corporatius.", es: "Limpieza discreta y constante para oficinas, despachos y espacios corporativos." } },
  { to: "/sectors/establiments", image: establiments, title: { ca: "Establiments comercials", es: "Establecimientos comerciales" }, text: { ca: "Comerç i restauració amb protocols compatibles amb APPCC i servei fora d'horari.", es: "Comercio y restauración con protocolos compatibles con APPCC y servicio fuera de horario." } },
  { to: "/sectors/equipaments-publics", image: publics, title: { ca: "Equipaments públics", es: "Equipamientos públicos" }, text: { ca: "Escoles, poliesportius i edificis administratius amb la traçabilitat que exigeix un plec.", es: "Escuelas, polideportivos y edificios administrativos con la trazabilidad que exige un pliego." } },
];

export const Route = createFileRoute("/sectors/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Sectors: neteja professional especialitzada | Netgar" },
      { name: "description", content: "Solucions de neteja per a indústries, oficines, establiments comercials i equipaments públics a Olot i Girona." },
      { property: "og:title", content: "Sectors de neteja professional | Netgar" },
      { property: "og:description", content: "Cada sector té les seves exigències: indústria, oficines, comerç i equipaments públics." },
      { property: "og:url", content: "https://netgar.com/sectors" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/sectors" }],
  }),
  component: () => (
    <DirectoryPage
      kicker={{ ca: "Netgar · Sectors", es: "Netgar · Sectores" }}
      title={{ ca: "Cada sector demana una neteja diferent.", es: "Cada sector pide una limpieza diferente." }}
      intro={{ ca: "Coneixem les exigències, els horaris i les normatives de cada activitat. Tria el teu sector i mira com hi treballem.", es: "Conocemos las exigencias, los horarios y las normativas de cada actividad. Elige tu sector y mira cómo trabajamos en él." }}
      entries={ENTRIES}
    />
  ),
});
