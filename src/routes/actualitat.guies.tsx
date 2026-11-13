import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, type ResourcePageData } from "@/components/resource-page";
import politica from "@/assets/politica-qualitat.pdf.asset.json";
import methodImage from "@/assets/netgar-method-quality.jpg";

const DATA: ResourcePageData = {
  kicker: { ca: "Actualitat · Guies", es: "Actualidad · Guías" },
  title: {
    ca: "Guies breus per decidir amb criteri.",
    es: "Guías breves para decidir con criterio.",
  },
  intro: {
    ca: "Documents i fitxes de treball que resumeixen què demanar, què revisar i què exigir quan es contracta un servei de neteja.",
    es: "Documentos y fichas de trabajo que resumen qué pedir, qué revisar y qué exigir al contratar un servicio de limpieza.",
  },
  image: methodImage,
  imageAlt: { ca: "Supervisió de qualitat amb llista de verificació", es: "Supervisión de calidad con lista de verificación" },
  items: [
    {
      title: { ca: "Guia de neteja i desinfecció a la indústria alimentària", es: "Guía de limpieza y desinfección en la industria alimentaria" },
      text: {
        ca: "Normativa, contingut del pla, punts crítics i registres, amb les fonts oficials citades.",
        es: "Normativa, contenido del plan, puntos críticos y registros, con las fuentes oficiales citadas.",
      },
      to: "/actualitat/guies/neteja-industria-alimentaria",
    },
    {
      title: { ca: "Què ha d'incloure un pla de neteja", es: "Qué debe incluir un plan de limpieza" },
      text: {
        ca: "Abast, freqüències, productes, substitucions i indicadors de seguiment: els punts que han de quedar escrits.",
        es: "Alcance, frecuencias, productos, sustituciones e indicadores de seguimiento: los puntos que deben quedar por escrito.",
      },
      to: "/metode-netgar",
    },
    {
      title: { ca: "Política de qualitat i medi ambient de Netgar", es: "Política de calidad y medio ambiente de Netgar" },
      text: {
        ca: "El document que recull els nostres compromisos de qualitat i gestió ambiental.",
        es: "El documento que recoge nuestros compromisos de calidad y gestión ambiental.",
      },
      href: politica.url,
      download: "Netgar-Politica-Qualitat-Medi-Ambient.pdf",
      label: { ca: "Descarregar PDF", es: "Descargar PDF" },
    },
    {
      title: { ca: "Neteja en sales blanques: què cal tenir en compte", es: "Limpieza en salas blancas: qué hay que tener en cuenta" },
      text: {
        ca: "Classificació d'àrees, accessos, seqüències i registre de controls abans de començar.",
        es: "Clasificación de áreas, accesos, secuencias y registro de controles antes de empezar.",
      },
      to: "/serveis/sales-blanques",
    },
    {
      title: { ca: "Treballs en alçada i espais confinats: requisits", es: "Trabajos en altura y espacios confinados: requisitos" },
      text: {
        ca: "Permits, equips de protecció i vigilància: què s'ha de tenir tancat abans d'iniciar l'activitat.",
        es: "Permisos, equipos de protección y vigilancia: qué hay que tener cerrado antes de iniciar la actividad.",
      },
      to: "/serveis/espais-confinats",
    },
  ],
  note: {
    ca: "Si necessites una guia d'un àmbit concret, preparem-la per a la teva consulta.",
    es: "Si necesitas una guía de un ámbito concreto, la preparamos para tu consulta.",
  },
};

export const Route = createFileRoute("/actualitat/guies")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Guies de neteja professional i qualitat | Netgar" },
      { name: "description", content: "Guies i fitxes de treball per contractar i supervisar un servei de neteja professional." },
      { property: "og:title", content: "Guies de neteja professional i qualitat | Netgar" },
      { property: "og:description", content: "Guies i fitxes de treball per contractar i supervisar un servei de neteja professional." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/actualitat/guies" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/actualitat/guies" }],
  }),
  component: () => <ResourcePage data={DATA} />,
});
