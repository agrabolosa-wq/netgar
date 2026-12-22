import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, type ResourcePageData } from "@/components/resource-page";
import politica from "@/assets/politica-qualitat.pdf.asset.json";
const labImage = { url: "https://images.pexels.com/photos/25916354/pexels-photo-25916354.jpeg?auto=compress&cs=tinysrgb&w=1600" };

const DATA: ResourcePageData = {
  kicker: { ca: "Actualitat · Blog i guies", es: "Actualidad · Blog y guías" },
  title: {
    ca: "Articles i guies per entendre i decidir amb criteri.",
    es: "Artículos y guías para entender y decidir con criterio.",
  },
  intro: {
    ca: "Articles pràctics sobre com es planifica i se supervisa un servei de neteja, i guies breus amb el que cal demanar, revisar i exigir.",
    es: "Artículos prácticos sobre cómo se planifica y supervisa un servicio de limpieza, y guías breves con lo que hay que pedir, revisar y exigir.",
  },
  image: labImage.url,
  imageAlt: { ca: "Tècnica de Netgar amb mostres de control", es: "Técnica de Netgar con muestras de control" },
  items: [
    {
      title: { ca: "30 anys de Netgar: d'un petit despatx a Olot a un equip de 120 persones", es: "30 años de Netgar: de un pequeño despacho en Olot a un equipo de 120 personas" },
      text: {
        ca: "El relleu generacional, l'especialització B2B, la tecnologia i la consultoria, arran del reportatge del Diari de Girona.",
        es: "El relevo generacional, la especialización B2B, la tecnología y la consultoría, a raíz del reportaje del Diari de Girona.",
      },
      to: "/actualitat/blogs/netgar-30-anys",
      label: { ca: "Llegir l'article", es: "Leer el artículo" },
    },
    {
      tag: { ca: "Article", es: "Artículo" },
      title: { ca: "Com es dimensiona un pla de neteja", es: "Cómo se dimensiona un plan de limpieza" },
      text: {
        ca: "Metres quadrats, persones, usos i franges horàries: les dades que determinen hores, freqüències i productes.",
        es: "Metros cuadrados, personas, usos y franjas horarias: los datos que determinan horas, frecuencias y productos.",
      },
      to: "/actualitat/blogs/com-dimensionar-pla-de-neteja",
      label: { ca: "Llegir l'article", es: "Leer el artículo" },
    },
    {
      tag: { ca: "Article", es: "Artículo" },
      title: { ca: "Netejar, desinfectar o esterilitzar: no és el mateix", es: "Limpiar, desinfectar o esterilizar: no es lo mismo" },
      text: {
        ca: "Tres nivells d'higiene, quan cal cadascun i com es verifica, amb la normativa europea de biocides.",
        es: "Tres niveles de higiene, cuándo hace falta cada uno y cómo se verifica, con la normativa europea de biocidas.",
      },
      to: "/actualitat/blogs/netejar-desinfectar-esterilitzar",
    },
    {
      tag: { ca: "Article", es: "Artículo" },
      title: { ca: "Anàlisi microbiològic: què es mesura i per què", es: "Análisis microbiológico: qué se mide y por qué" },
      text: {
        ca: "Superfícies, aigua i aire. El control que converteix una neteja aparent en un resultat verificable.",
        es: "Superficies, agua y aire. El control que convierte una limpieza aparente en un resultado verificable.",
      },
      to: "/consultoria",
    },
    {
      tag: { ca: "Article", es: "Artículo" },
      title: { ca: "Punts de contacte: què es desinfecta cada dia", es: "Puntos de contacto: qué se desinfecta cada día" },
      text: {
        ca: "Manilles, interruptors, ascensors i taquilles: el mapa de zones que cal repassar amb més freqüència.",
        es: "Manillas, interruptores, ascensores y taquillas: el mapa de zonas que hay que repasar con más frecuencia.",
      },
      to: "/sectors/oficines",
    },
    {
      tag: { ca: "Article", es: "Artículo" },
      title: { ca: "Neteja de plaques solars: cada quant i per què", es: "Limpieza de placas solares: cada cuánto y por qué" },
      text: {
        ca: "La brutícia acumulada redueix la producció i pot escurçar la vida útil de la instal·lació.",
        es: "La suciedad acumulada reduce la producción y puede acortar la vida útil de la instalación.",
      },
      to: "/serveis/plaques-solars",
    },
{
      title: { ca: "Guia de neteja i desinfecció a la indústria alimentària", es: "Guía de limpieza y desinfección en la industria alimentaria" },
      text: {
        ca: "Normativa, contingut del pla, punts crítics i registres, amb les fonts oficials citades.",
        es: "Normativa, contenido del plan, puntos críticos y registros, con las fuentes oficiales citadas.",
      },
      to: "/actualitat/guies/neteja-industria-alimentaria",
    },
    {
      tag: { ca: "Guia", es: "Guía" },
      title: { ca: "Què ha d'incloure un pla de neteja", es: "Qué debe incluir un plan de limpieza" },
      text: {
        ca: "Abast, freqüències, productes, substitucions i indicadors de seguiment: els punts que han de quedar escrits.",
        es: "Alcance, frecuencias, productos, sustituciones e indicadores de seguimiento: los puntos que deben quedar por escrito.",
      },
      to: "/metode-netgar",
    },
    {
      tag: { ca: "Guia", es: "Guía" },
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
      tag: { ca: "Guia", es: "Guía" },
      title: { ca: "Neteja en sales blanques: què cal tenir en compte", es: "Limpieza en salas blancas: qué hay que tener en cuenta" },
      text: {
        ca: "Classificació d'àrees, accessos, seqüències i registre de controls abans de començar.",
        es: "Clasificación de áreas, accesos, secuencias y registro de controles antes de empezar.",
      },
      to: "/serveis/sales-blanques",
    },
    {
      tag: { ca: "Guia", es: "Guía" },
      title: { ca: "Treballs en alçada i espais confinats: requisits", es: "Trabajos en altura y espacios confinados: requisitos" },
      text: {
        ca: "Permits, equips de protecció i vigilància: què s'ha de tenir tancat abans d'iniciar l'activitat.",
        es: "Permisos, equipos de protección y vigilancia: qué hay que tener cerrado antes de iniciar la actividad.",
      },
      to: "/serveis/espais-confinats",
    },
  ],
  note: {
    ca: "Els articles s'amplien progressivament. Si vols proposar un tema, digues-nos-ho.",
    es: "Los artículos se amplían progresivamente. Si quieres proponer un tema, dínoslo.",
  },
};

export const Route = createFileRoute("/actualitat/blogs")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Blog i guies de neteja professional | Netgar" },
      { name: "description", content: "Articles i guies pràctiques sobre plans de neteja, higiene, qualitat i contractació de serveis de neteja." },
      { property: "og:title", content: "Blog i guies de neteja professional | Netgar" },
      { property: "og:description", content: "Articles i guies pràctiques sobre plans de neteja, higiene, qualitat i contractació de serveis de neteja." },
      { property: "og:url", content: "https://netgar.com/actualitat/blogs" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/actualitat/blogs" }],
  }),
  component: () => <ResourcePage data={DATA} />,
});
