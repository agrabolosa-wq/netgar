import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage, type DirectoryEntry } from "@/components/directory-page";
const sales = "/media/real/netgar-sala-blanca-vidres.jpg";
const solar = "/media/real/netgar-plaques-terrat.jpg";
const altura = "/media/real/netgar-vidres-mur-cortina-net.jpg";
const confinats = "https://images.pexels.com/photos/10922959/pexels-photo-10922959.jpeg?auto=compress&cs=tinysrgb&w=1600";

const ENTRIES: DirectoryEntry[] = [
  { to: "/serveis/sales-blanques", image: sales, title: { ca: "Sales blanques", es: "Salas blancas" }, text: { ca: "Entorns controlats amb POEs, rotació de desinfectants i traçabilitat completa.", es: "Entornos controlados con PNTs, rotación de desinfectantes y trazabilidad completa." } },
  { to: "/serveis/plaques-solars", image: solar, title: { ca: "Plaques solars", es: "Placas solares" }, text: { ca: "Neteja fotovoltaica amb aigua osmotitzada, sense abrasius i amb informe fotogràfic.", es: "Limpieza fotovoltaica con agua osmotizada, sin abrasivos y con informe fotográfico." } },
  { to: "/serveis/treballs-altura", image: altura, title: { ca: "Vidres i treballs en altura", es: "Cristales y trabajos en altura" }, text: { ca: "Façanes, vidres i murs amb grues, braços ploma i plataformes elevadores, personal format i CAE en regla.", es: "Fachadas, cristales y muros con grúas, brazos pluma y plataformas elevadoras, personal formado y CAE en regla." } },
  { to: "/serveis/espais-confinats", image: confinats, title: { ca: "Espais confinats", es: "Espacios confinados" }, text: { ca: "Dipòsits, sitges i fosses amb permís d'entrada, mesurament i vigilància exterior.", es: "Depósitos, silos y fosos con permiso de entrada, medición y vigilancia exterior." } },
  { to: "/serveis/analisis-microbiologiques", image: "/media/real/netgar-sala-blanca-alcada.jpg", title: { ca: "Anàlisis microbiològiques", es: "Análisis microbiológicos" }, text: { ca: "Superfícies, aigua i aire als punts crítics, amb informe de resultats per espai.", es: "Superficies, agua y aire en los puntos críticos, con informe de resultados por espacio." } },
  { to: "/serveis/garatges", image: "/media/real/netgar-garatge-porta.jpg", title: { ca: "Garatges i aparcaments soterranis", es: "Garajes y aparcamientos subterráneos" }, text: { ca: "Fregadores, hidropressió i tractament de taques d'oli, per zones i sense tancar l'accés.", es: "Fregadoras, hidropresión y tratamiento de manchas de aceite, por zonas y sin cerrar el acceso." } },
];

export const Route = createFileRoute("/serveis/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Serveis complementaris de neteja | Netgar" },
      { name: "description", content: "Sales blanques, plaques solars, vidres i treballs en altura, espais confinats, garatges i anàlisis microbiològiques, com a part del pla de neteja integral dels nostres clients." },
      { property: "og:title", content: "Serveis complementaris de neteja | Netgar" },
      { property: "og:description", content: "Intervencions tècniques amb personal format, procediments escrits i informes de servei." },
      { property: "og:url", content: "https://netgar.com/serveis" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/serveis" }],
  }),
  component: () => (
    <DirectoryPage
      kicker={{ ca: "Netgar · Serveis complementaris", es: "Netgar · Servicios complementarios" }}
      title={{ ca: "Tot el que necessita l'espai, dins d'un mateix pla.", es: "Todo lo que necesita el espacio, dentro de un mismo plan." }}
      intro={{ ca: "No són serveis aïllats. Els afegim al pla de neteja recurrent dels nostres clients: si netegem les oficines, ens n'ocupem també dels vidres; si treballem a la indústria, de les alçades, les plaques solars o els espais confinats. Un sol proveïdor, un sol equip de coordinació.", es: "No son servicios aislados. Los añadimos al plan de limpieza recurrente de nuestros clientes: si limpiamos las oficinas, nos ocupamos también de los cristales; si trabajamos en la industria, de las alturas, las placas solares o los espacios confinados. Un solo proveedor, un solo equipo de coordinación." }}
      entries={ENTRIES}
    />
  ),
});
