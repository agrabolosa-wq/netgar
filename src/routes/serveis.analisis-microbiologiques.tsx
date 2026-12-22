import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";

const DATA: ServicePageData = {
  kicker: { ca: "Servei complementari · Anàlisis microbiològiques", es: "Servicio complementario · Análisis microbiológicos" },
  title: { ca: "Neteja verificada amb dades, no només a la vista.", es: "Limpieza verificada con datos, no solo a la vista." },
  intro: {
    ca: "En entorns sensibles no n'hi ha prou que un espai sembli net. Comprovem l'eficàcia de la neteja amb anàlisis microbiològiques de superfícies, aigua i aire als punts crítics de la instal·lació, i us lliurem un informe de resultats per a cada espai.",
    es: "En entornos sensibles no basta con que un espacio parezca limpio. Comprobamos la eficacia de la limpieza con análisis microbiológicos de superficies, agua y aire en los puntos críticos de la instalación, y os entregamos un informe de resultados para cada espacio.",
  },
  hero: { src: "/media/real/netgar-sala-blanca-alcada.jpg", width: 1088, height: 1445, position: "50% 40%", alt: { ca: "Operari amb bata, còfia i guants netejant les parets d'una sala blanca", es: "Operario con bata, cofia y guantes limpiando las paredes de una sala blanca" } },
  heroVariant: "integrated",
  highlights: [
    { value: { ca: "Superfícies", es: "Superficies" }, label: { ca: "Controls als punts de contacte i a les zones crítiques.", es: "Controles en los puntos de contacto y en las zonas críticas." } },
    { value: { ca: "Aigua i aire", es: "Agua y aire" }, label: { ca: "Mostreig segons el risc i l'activitat de cada espai.", es: "Muestreo según el riesgo y la actividad de cada espacio." } },
    { value: { ca: "Informe", es: "Informe" }, label: { ca: "Resultats per espai, comparables d'un control a l'altre.", es: "Resultados por espacio, comparables de un control a otro." } },
    { value: { ca: "IFS · BRC", es: "IFS · BRC" }, label: { ca: "Plans i registres preparats per a auditories alimentàries.", es: "Planes y registros preparados para auditorías alimentarias." } },
  ],
  featureA: {
    kicker: { ca: "Per què analitzar", es: "Por qué analizar" },
    title: { ca: "La neteja es demostra.", es: "La limpieza se demuestra." },
    text: {
      ca: "Les anàlisis ens permeten saber si el pla de neteja funciona, detectar a temps els punts febles i ajustar productes, freqüències o mètodes abans que apareguin incidències.",
      es: "Los análisis nos permiten saber si el plan de limpieza funciona, detectar a tiempo los puntos débiles y ajustar productos, frecuencias o métodos antes de que aparezcan incidencias.",
    },
    photo: { src: "/media/real/netgar-sala-blanca-vidres.jpg", width: 1088, height: 1446, position: "40% 45%", alt: { ca: "Operari amb granota i còfia netejant els vidres d'un passadís de sala blanca", es: "Operario con mono y cofia limpiando los cristales de un pasillo de sala blanca" } },
    items: [
      { title: { ca: "Punts crítics definits", es: "Puntos críticos definidos" }, text: { ca: "Identifiquem amb vosaltres on cal controlar: superfícies de contacte, zones de producció, aigua i aire.", es: "Identificamos con vosotros dónde hay que controlar: superficies de contacto, zonas de producción, agua y aire." } },
      { title: { ca: "Seguiment al llarg del temps", es: "Seguimiento a lo largo del tiempo" }, text: { ca: "Els resultats es registren per espai i es comparen entre controls per veure l'evolució.", es: "Los resultados se registran por espacio y se comparan entre controles para ver la evolución." } },
      { title: { ca: "Accions correctives", es: "Acciones correctivas" }, text: { ca: "Si un resultat surt de límit, revisem el procediment i reforcem la neteja de la zona afectada.", es: "Si un resultado sale de límite, revisamos el procedimiento y reforzamos la limpieza de la zona afectada." } },
    ],
  },
  scope: {
    kicker: { ca: "On l'apliquem", es: "Dónde lo aplicamos" },
    title: { ca: "Espais on la higiene s'ha de poder demostrar.", es: "Espacios donde la higiene se tiene que poder demostrar." },
    items: [
      { title: { ca: "Sales blanques i laboratoris", es: "Salas blancas y laboratorios" }, text: { ca: "Entorns controlats on cal evidència de cada neteja.", es: "Entornos controlados donde hace falta evidencia de cada limpieza." } },
      { title: { ca: "Indústria alimentària", es: "Industria alimentaria" }, text: { ca: "Plantes i obradors que treballen amb protocols IFS o BRC.", es: "Plantas y obradores que trabajan con protocolos IFS o BRC." } },
      { title: { ca: "Plantes industrials", es: "Plantas industriales" }, text: { ca: "Zones de producció amb requisits d'higiene específics.", es: "Zonas de producción con requisitos de higiene específicos." } },
      { title: { ca: "Documentació per a auditories", es: "Documentación para auditorías" }, text: { ca: "Informes i registres a punt per a inspeccions i auditories de client.", es: "Informes y registros a punto para inspecciones y auditorías de cliente." } },
    ],
  },
};

export const Route = createFileRoute("/serveis/analisis-microbiologiques")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Anàlisis microbiològiques de la neteja | Netgar" },
      { name: "description", content: "Verifiquem l'eficàcia de la neteja amb anàlisis microbiològiques de superfícies, aigua i aire als punts crítics, amb informe de resultats per espai." },
      { property: "og:title", content: "Anàlisis microbiològiques | Netgar" },
      { property: "og:description", content: "Neteja verificada amb dades als punts crítics de la instal·lació." },
      { property: "og:url", content: "https://netgar.com/serveis/analisis-microbiologiques" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/serveis/analisis-microbiologiques" }],
  }),
  component: () => <ServicePage data={DATA} />,
});
