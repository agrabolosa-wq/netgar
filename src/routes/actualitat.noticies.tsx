import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, type ResourcePageData } from "@/components/resource-page";
const facadeImage = { url: "/media/real/netgar-seu-lateral.jpg" };

const DATA: ResourcePageData = {
  kicker: { ca: "Actualitat · Notícies", es: "Actualidad · Noticias" },
  title: {
    ca: "Què passa a Netgar.",
    es: "Qué pasa en Netgar.",
  },
  intro: {
    ca: "Novetats de l'empresa, nous serveis, certificacions i projectes en marxa.",
    es: "Novedades de la empresa, nuevos servicios, certificaciones y proyectos en marcha.",
  },
  image: facadeImage.url,
  imageAlt: { ca: "Fachada de la seu de Netgar a Olot", es: "Fachada de la sede de Netgar en Olot" },
  items: [
    {
      title: { ca: "Netgar celebra 30 anys", es: "Netgar celebra 30 años" },
      text: {
        ca: "El Diari de Girona repassa la nostra trajectòria. Ho expliquem en un article al blog.",
        es: "El Diari de Girona repasa nuestra trayectoria. Lo contamos en un artículo en el blog.",
      },
      to: "/actualitat/blogs/netgar-30-anys",
    },
    {
      title: { ca: "Nous serveis complementaris", es: "Nuevos servicios complementarios" },
      text: {
        ca: "Ampliem el pla de neteja dels nostres clients amb sales blanques, treballs en alçada, espais confinats i maquinària especialitzada.",
        es: "Ampliamos el plan de limpieza de nuestros clientes con salas blancas, trabajos en altura, espacios confinados y maquinaria especializada.",
      },
      to: "/serveis",
    },
    {
      title: { ca: "Anàlisi microbiològic dins la consultoria", es: "Análisis microbiológico dentro de la consultoría" },
      text: {
        ca: "Incorporem controls de superfícies, aigua i aire amb informe de resultats per a cada espai.",
        es: "Incorporamos controles de superficies, agua y aire con informe de resultados para cada espacio.",
      },
      to: "/consultoria",
    },
    {
      title: { ca: "Zones de servei: Osona se suma a l'àmbit de Girona", es: "Zonas de servicio: Osona se suma al ámbito de Girona" },
      text: {
        ca: "Cobrim Olot, la Garrotxa, Girona i les comarques veïnes, i ara també Osona.",
        es: "Cubrimos Olot, la Garrotxa, Girona y las comarcas vecinas, y ahora también Osona.",
      },
      to: "/contacte",
      hash: "zones-servei",
    },
    {
      title: { ca: "Treballa amb nosaltres: nou espai de candidatures", es: "Trabaja con nosotros: nuevo espacio de candidaturas" },
      text: {
        ca: "Obrim un formulari per rebre candidatures i publicar ofertes obertes.",
        es: "Abrimos un formulario para recibir candidaturas y publicar ofertas abiertas.",
      },
      to: "/contacta/treballa-amb-nosaltres",
    },
  ],
  note: {
    ca: "Vols rebre les novetats de Netgar? Escriu-nos i t'afegim als avisos.",
    es: "¿Quieres recibir las novedades de Netgar? Escríbenos y te añadimos a los avisos.",
  },
};

export const Route = createFileRoute("/actualitat/noticies")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Notícies i novetats de Netgar | Netgar" },
      { name: "description", content: "Novetats de Netgar: nous serveis complementaris, anàlisi microbiològic, zones de servei i candidatures." },
      { property: "og:title", content: "Notícies i novetats de Netgar | Netgar" },
      { property: "og:description", content: "Novetats de Netgar: nous serveis complementaris, anàlisi microbiològic, zones de servei i candidatures." },
      { property: "og:url", content: "https://netgar.com/actualitat/noticies" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/actualitat/noticies" }],
  }),
  component: () => <ResourcePage data={DATA} />,
});
