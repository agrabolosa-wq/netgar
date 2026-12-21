import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage, type DirectoryEntry } from "@/components/directory-page";
const sales = "/media/real/netgar-sala-blanca-vidres.jpg";
const solar = "/media/real/netgar-plaques-terrat.jpg";
const altura = "/media/real/netgar-vidres-mur-cortina-net.jpg";
const confinats = "https://images.pexels.com/photos/10922959/pexels-photo-10922959.jpeg?auto=compress&cs=tinysrgb&w=1600";
const maquinaria = "/media/real/netgar-maquinaria-fregadora.jpg";

const ENTRIES: DirectoryEntry[] = [
  { to: "/serveis/sales-blanques", image: sales, title: { ca: "Sales blanques", es: "Salas blancas" }, text: { ca: "Entorns controlats amb POEs, rotació de desinfectants i traçabilitat completa.", es: "Entornos controlados con PNTs, rotación de desinfectantes y trazabilidad completa." } },
  { to: "/serveis/plaques-solars", image: solar, title: { ca: "Plaques solars", es: "Placas solares" }, text: { ca: "Neteja fotovoltaica amb aigua osmotitzada, sense abrasius i amb informe fotogràfic.", es: "Limpieza fotovoltaica con agua osmotizada, sin abrasivos y con informe fotográfico." } },
  { to: "/serveis/treballs-altura", image: altura, title: { ca: "Vidres i treballs en altura", es: "Cristales y trabajos en altura" }, text: { ca: "Façanes, vidres i murs amb grues, braços ploma i plataformes elevadores, personal format i CAE en regla.", es: "Fachadas, cristales y muros con grúas, brazos pluma y plataformas elevadoras, personal formado y CAE en regla." } },
  { to: "/serveis/espais-confinats", image: confinats, title: { ca: "Espais confinats", es: "Espacios confinados" }, text: { ca: "Dipòsits, sitges i fosses amb permís d'entrada, mesurament i vigilància exterior.", es: "Depósitos, silos y fosos con permiso de entrada, medición y vigilancia exterior." } },
  { to: "/serveis/maquinaria", image: maquinaria, title: { ca: "Maquinària especialitzada", es: "Maquinaria especializada" }, text: { ca: "Fregadores, hidropressió, aspiració industrial i tractament de paviments.", es: "Fregadoras, hidropresión, aspiración industrial y tratamiento de pavimentos." } },
  { to: "/serveis/garatges", image: "/media/real/netgar-garatge-porta.jpg", title: { ca: "Garatges i aparcaments soterranis", es: "Garajes y aparcamientos subterráneos" }, text: { ca: "Fregadores, hidropressió i tractament de taques d'oli, per zones i sense tancar l'accés.", es: "Fregadoras, hidropresión y tratamiento de manchas de aceite, por zonas y sin cerrar el acceso." } },
];

export const Route = createFileRoute("/serveis/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Serveis tècnics de neteja especialitzada | Netgar" },
      { name: "description", content: "Sales blanques, plaques solars, vidres i treballs en altura, espais confinats i maquinària especialitzada amb protocols i seguretat." },
      { property: "og:title", content: "Serveis tècnics de neteja | Netgar" },
      { property: "og:description", content: "Intervencions tècniques amb personal format, procediments escrits i informes de servei." },
      { property: "og:url", content: "https://netgar.com/serveis" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/serveis" }],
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
