import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, type ResourcePageData } from "@/components/resource-page";
const labImage = { url: "https://images.pexels.com/photos/25916354/pexels-photo-25916354.jpeg?auto=compress&cs=tinysrgb&w=1600" };

const DATA: ResourcePageData = {
  kicker: { ca: "Actualitat · Blogs", es: "Actualidad · Blogs" },
  title: {
    ca: "Idees clau per entendre bé la neteja professional.",
    es: "Ideas clave para entender bien la limpieza profesional.",
  },
  intro: {
    ca: "Articles curts i pràctics sobre com es planifica, s'executa i se supervisiona un servei de neteja en entorns reals.",
    es: "Artículos cortos y prácticos sobre cómo se planifica, ejecuta y supervisa un servicio de limpieza en entornos reales.",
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
      title: { ca: "Com es dimensiona un pla de neteja", es: "Cómo se dimensiona un plan de limpieza" },
      text: {
        ca: "Metres quadrats, persones, usos i franges horàries: les dades que determinen hores, freqüències i productes.",
        es: "Metros cuadrados, personas, usos y franjas horarias: los datos que determinan horas, frecuencias y productos.",
      },
      to: "/actualitat/blogs/com-dimensionar-pla-de-neteja",
      label: { ca: "Llegir l'article", es: "Leer el artículo" },
    },
    {
      title: { ca: "Netejar, desinfectar o esterilitzar: no és el mateix", es: "Limpiar, desinfectar o esterilizar: no es lo mismo" },
      text: {
        ca: "Tres nivells d'higiene, quan cal cadascun i com es verifica, amb la normativa europea de biocides.",
        es: "Tres niveles de higiene, cuándo hace falta cada uno y cómo se verifica, con la normativa europea de biocidas.",
      },
      to: "/actualitat/blogs/netejar-desinfectar-esterilitzar",
    },
    {
      title: { ca: "Anàlisi microbiològic: què es mesura i per què", es: "Análisis microbiológico: qué se mide y por qué" },
      text: {
        ca: "Superfícies, aigua i aire. El control que converteix una neteja aparent en un resultat verificable.",
        es: "Superficies, agua y aire. El control que convierte una limpieza aparente en un resultado verificable.",
      },
      to: "/consultoria",
    },
    {
      title: { ca: "Punts de contacte: què es desinfecta cada dia", es: "Puntos de contacto: qué se desinfecta cada día" },
      text: {
        ca: "Manilles, interruptors, ascensors i taquilles: el mapa de zones que cal repassar amb més freqüència.",
        es: "Manillas, interruptores, ascensores y taquillas: el mapa de zonas que hay que repasar con más frecuencia.",
      },
      to: "/sectors/oficines",
    },
    {
      title: { ca: "Neteja de plaques solars: cada quant i per què", es: "Limpieza de placas solares: cada cuánto y por qué" },
      text: {
        ca: "La brutícia acumulada redueix la producció i pot escurçar la vida útil de la instal·lació.",
        es: "La suciedad acumulada reduce la producción y puede acortar la vida útil de la instalación.",
      },
      to: "/serveis/plaques-solars",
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
      { title: "Blogs de neteja professional | Netgar" },
      { name: "description", content: "Articles curts i pràctics sobre plans de neteja, controls microbiològics i manteniment d'espais." },
      { property: "og:title", content: "Blogs de neteja professional | Netgar" },
      { property: "og:description", content: "Articles curts i pràctics sobre plans de neteja, controls microbiològics i manteniment d'espais." },
      { property: "og:url", content: "https://netgar.com/actualitat/blogs" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/actualitat/blogs" }],
  }),
  component: () => <ResourcePage data={DATA} />,
});
