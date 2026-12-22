import { createFileRoute } from "@tanstack/react-router";
import { ResourcePage, type ResourcePageData } from "@/components/resource-page";
const facadeImage = { url: "/media/real/netgar-seu-lateral.jpg" };

const DATA: ResourcePageData = {
  kicker: { ca: "Actualitat · Notícies i casos d'èxit", es: "Actualidad · Noticias y casos de éxito" },
  title: {
    ca: "Què passa a Netgar.",
    es: "Qué pasa en Netgar.",
  },
  intro: {
    ca: "Novetats de l'empresa, nous serveis i certificacions, i alguns dels entorns on el nostre equip treballa cada dia.",
    es: "Novedades de la empresa, nuevos servicios y certificaciones, y algunos de los entornos donde nuestro equipo trabaja cada día.",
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
      tag: { ca: "Notícia", es: "Noticia" },
      title: { ca: "Nous serveis complementaris", es: "Nuevos servicios complementarios" },
      text: {
        ca: "Ampliem el pla de neteja dels nostres clients amb sales blanques, treballs en alçada, espais confinats i maquinària especialitzada.",
        es: "Ampliamos el plan de limpieza de nuestros clientes con salas blancas, trabajos en altura, espacios confinados y maquinaria especializada.",
      },
      to: "/serveis",
    },
    {
      tag: { ca: "Notícia", es: "Noticia" },
      title: { ca: "Anàlisi microbiològic dins la consultoria", es: "Análisis microbiológico dentro de la consultoría" },
      text: {
        ca: "Incorporem controls de superfícies, aigua i aire amb informe de resultats per a cada espai.",
        es: "Incorporamos controles de superficies, agua y aire con informe de resultados para cada espacio.",
      },
      to: "/consultoria",
    },
    {
      tag: { ca: "Notícia", es: "Noticia" },
      title: { ca: "Zones de servei: Osona se suma a l'àmbit de Girona", es: "Zonas de servicio: Osona se suma al ámbito de Girona" },
      text: {
        ca: "Cobrim Olot, la Garrotxa, Girona i les comarques veïnes, i ara també Osona.",
        es: "Cubrimos Olot, la Garrotxa, Girona y las comarcas vecinas, y ahora también Osona.",
      },
      to: "/contacte",
      hash: "zones-servei",
    },
    {
      tag: { ca: "Notícia", es: "Noticia" },
      title: { ca: "Treballa amb nosaltres: nou espai de candidatures", es: "Trabaja con nosotros: nuevo espacio de candidaturas" },
      text: {
        ca: "Obrim un formulari per rebre candidatures i publicar ofertes obertes.",
        es: "Abrimos un formulario para recibir candidaturas y publicar ofertas abiertas.",
      },
      to: "/contacta/treballa-amb-nosaltres",
    },
{
      title: { ca: "Indústria alimentària", es: "Industria alimentaria" },
      text: {
        ca: "Sales blanques i zones de producció: accessos, seqüències de neteja i registre de controls.",
        es: "Salas blancas y zonas de producción: accesos, secuencias de limpieza y registro de controles.",
      },
      to: "/serveis/sales-blanques",
    },
    {
      tag: { ca: "Cas d'èxit", es: "Caso de éxito" },
      title: { ca: "Oficines corporatives", es: "Oficinas corporativas" },
      text: {
        ca: "Personal fix, horari de matinada i repàs de punts de contacte abans que comenci la jornada.",
        es: "Personal fijo, horario de madrugada y repaso de puntos de contacto antes de que empiece la jornada.",
      },
      to: "/sectors/oficines",
    },
    {
      tag: { ca: "Cas d'èxit", es: "Caso de éxito" },
      title: { ca: "Establiments comercials", es: "Establecimientos comerciales" },
      text: {
        ca: "Obertura i tancament: vidres, terres i lavabos llestos per al primer client.",
        es: "Apertura y cierre: cristales, suelos y aseos listos para el primer cliente.",
      },
      to: "/sectors/establiments",
    },
    {
      tag: { ca: "Cas d'èxit", es: "Caso de éxito" },
      title: { ca: "Equipaments públics", es: "Equipamientos públicos" },
      text: {
        ca: "Plans amb pics de concurrència, torns de matí i tarda i productes de baix impacte.",
        es: "Planes con picos de concurrencia, turnos de mañana y tarde y productos de bajo impacto.",
      },
      to: "/sectors/equipaments-publics",
    },
    {
      tag: { ca: "Cas d'èxit", es: "Caso de éxito" },
      title: { ca: "Cobertes solars", es: "Cubiertas solares" },
      text: {
        ca: "Neteja de plaques amb equips propis i protocols de seguretat en alçada.",
        es: "Limpieza de placas con equipos propios y protocolos de seguridad en altura.",
      },
      to: "/serveis/plaques-solars",
    },
    {
      tag: { ca: "Cas d'èxit", es: "Caso de éxito" },
      title: { ca: "Maquinària i actius industrials", es: "Maquinaria y activos industriales" },
      text: {
        ca: "Neteja tècnica de maquinària per recuperar rendiment i facilitar la inspecció.",
        es: "Limpieza técnica de maquinaria para recuperar rendimiento y facilitar la inspección.",
      },
      to: "/serveis/maquinaria",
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
      { title: "Notícies i casos d'èxit de Netgar | Netgar" },
      { name: "description", content: "Novetats de Netgar i casos d'èxit: entorns on treballem cada dia i com els supervisem." },
      { property: "og:title", content: "Notícies i casos d'èxit de Netgar | Netgar" },
      { property: "og:description", content: "Novetats de Netgar i casos d'èxit: entorns on treballem cada dia i com els supervisem." },
      { property: "og:url", content: "https://netgar.com/actualitat/noticies" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/actualitat/noticies" }],
  }),
  component: () => <ResourcePage data={DATA} />,
});
