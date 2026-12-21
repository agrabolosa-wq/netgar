import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, type ResourcePageData } from "@/components/resource-page";
const foodImage = { url: "https://images.pexels.com/photos/7870751/pexels-photo-7870751.jpeg?auto=compress&cs=tinysrgb&w=1600" };

const DATA: ResourcePageData = {
  kicker: { ca: "Actualitat · Casos d'èxit", es: "Actualidad · Casos de éxito" },
  title: {
    ca: "Treball que es pot ensenyar.",
    es: "Trabajo que se puede enseñar.",
  },
  intro: {
    ca: "Una selecció d'entorns on el nostre equip intervé cada dia, amb el que cal tenir en compte i com se supervisiona.",
    es: "Una selección de entornos donde nuestro equipo interviene cada día, con lo que hay que tener en cuenta y cómo se supervisa.",
  },
  image: foodImage.url,
  imageAlt: { ca: "Equip de Netgar en una zona de producció alimentària", es: "Equipo de Netgar en una zona de producción alimentaria" },
  items: [
    {
      title: { ca: "Indústria alimentària", es: "Industria alimentaria" },
      text: {
        ca: "Sales blanques i zones de producció: accessos, seqüències de neteja i registre de controls.",
        es: "Salas blancas y zonas de producción: accesos, secuencias de limpieza y registro de controles.",
      },
      to: "/serveis/sales-blanques",
    },
    {
      title: { ca: "Oficines corporatives", es: "Oficinas corporativas" },
      text: {
        ca: "Personal fix, horari de matinada i repàs de punts de contacte abans que comenci la jornada.",
        es: "Personal fijo, horario de madrugada y repaso de puntos de contacto antes de que empiece la jornada.",
      },
      to: "/sectors/oficines",
    },
    {
      title: { ca: "Establiments comercials", es: "Establecimientos comerciales" },
      text: {
        ca: "Obertura i tancament: vidres, terres i lavabos llestos per al primer client.",
        es: "Apertura y cierre: cristales, suelos y aseos listos para el primer cliente.",
      },
      to: "/sectors/establiments",
    },
    {
      title: { ca: "Equipaments públics", es: "Equipamientos públicos" },
      text: {
        ca: "Plans amb pics de concurrència, torns de matí i tarda i productes de baix impacte.",
        es: "Planes con picos de concurrencia, turnos de mañana y tarde y productos de bajo impacto.",
      },
      to: "/sectors/equipaments-publics",
    },
    {
      title: { ca: "Cobertes solars", es: "Cubiertas solares" },
      text: {
        ca: "Neteja de plaques amb equips propis i protocols de seguretat en alçada.",
        es: "Limpieza de placas con equipos propios y protocolos de seguridad en altura.",
      },
      to: "/serveis/plaques-solars",
    },
    {
      title: { ca: "Maquinària i actius industrials", es: "Maquinaria y activos industriales" },
      text: {
        ca: "Neteja tècnica de maquinària per recuperar rendiment i facilitar la inspecció.",
        es: "Limpieza técnica de maquinaria para recuperar rendimiento y facilitar la inspección.",
      },
      to: "/serveis/maquinaria",
    },
  ],
  note: {
    ca: "Els casos amb client, dades i resultats es preparen a petició.",
    es: "Los casos con cliente, datos y resultados se preparan a petición.",
  },
};

export const Route = createFileRoute("/actualitat/casos-exit")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Casos d'èxit de neteja professional | Netgar" },
      { name: "description", content: "Entorns reals on Netgar intervé cada dia: indústria, oficines, comerç, equipaments públics i cobertes solars." },
      { property: "og:title", content: "Casos d'èxit de neteja professional | Netgar" },
      { property: "og:description", content: "Entorns reals on Netgar intervé cada dia: indústria, oficines, comerç, equipaments públics i cobertes solars." },
      { property: "og:url", content: "https://netgar.com/actualitat/casos-exit" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/actualitat/casos-exit" }],
  }),
  component: () => <ResourcePage data={DATA} />,
});
