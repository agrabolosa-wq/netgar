import { createFileRoute } from "@tanstack/react-router";
import { SpecializedPage, type SpecializedPageData } from "@/components/specialized-page";
const image = "/media/real/netgar-maquinaria-fregadora.jpg";

const DATA: SpecializedPageData = {
  kicker: { ca: "Serveis tècnics · Maquinària especialitzada", es: "Servicios técnicos · Maquinaria especializada" },
  title: { ca: "Superfícies grans, resultats que es veuen.", es: "Superficies grandes, resultados que se ven." },
  intro: { ca: "Fregadores, hidropressió d'alta pressió, aspiració industrial i generadors de vapor per a paviments i instal·lacions que una neteja manual no pot resoldre.", es: "Fregadoras, hidropresión de alta presión, aspiración industrial y generadores de vapor para pavimentos e instalaciones que una limpieza manual no puede resolver." },
  image,
  imageAlt: { ca: "Operària de Netgar netejant el paviment d'un vestíbul amb una fregadora", es: "Operaria de Netgar limpiando el pavimento de un vestíbulo con una fregadora" },
  bandImage: { src: "/media/real/netgar-maquinaria-fregadora-passadis.jpg", alt: { ca: "Operari amb bata i còfia netejant amb fregadora el paviment d'un passadís d'entorn controlat", es: "Operario con bata y cofia limpiando con fregadora el pavimento de un pasillo de entorno controlado" }, position: "50% 38%" },
  highlights: [
    { value: { ca: "Parc propi", es: "Parque propio" }, label: { ca: "Maquinària mantinguda i operada per personal format.", es: "Maquinaria mantenida y operada por personal formado." } },
    { value: { ca: "- aigua", es: "- agua" }, label: { ca: "Dosificació controlada i reutilització quan el procés ho permet.", es: "Dosificación controlada y reutilización cuando el proceso lo permite." } },
    { value: { ca: "Gran superfície", es: "Gran superficie" }, label: { ca: "Milers de metres quadrats en una sola intervenció planificada.", es: "Miles de metros cuadrados en una sola intervención planificada." } },
    { value: { ca: "Acabat uniforme", es: "Acabado uniforme" }, label: { ca: "Resultat homogeni, sense marques ni zones oblidades.", es: "Resultado homogéneo, sin marcas ni zonas olvidadas." } },
  ],
  includes: [
    { title: { ca: "Fregadores conductor assegut", es: "Fregadoras con conductor sentado" }, text: { ca: "Naus, magatzems i pàrquings amb fregat i aspiració en una sola passada.", es: "Naves, almacenes y aparcamientos con fregado y aspiración en una sola pasada." } },
    { title: { ca: "Hidropressió", es: "Hidropresión" }, text: { ca: "Aigua a alta pressió, freda o calenta, per a greix, ciment o brutícia incrustada.", es: "Agua a alta presión, fría o caliente, para grasa, cemento o suciedad incrustada." } },
    { title: { ca: "Aspiració industrial", es: "Aspiración industrial" }, text: { ca: "Aspiradors de gran cabal per a pols, encenalls, líquids i residus de procés.", es: "Aspiradores de gran caudal para polvo, virutas, líquidos y residuos de proceso." } },
    { title: { ca: "Vapor i injecció-extracció", es: "Vapor e inyección-extracción" }, text: { ca: "Desinfecció amb vapor i recuperació profunda de moquetes i tapisseries.", es: "Desinfección con vapor y recuperación profunda de moquetas y tapicerías." } },
    { title: { ca: "Tractament de paviments", es: "Tratamiento de pavimentos" }, text: { ca: "Decapat, segellat, abrillantat i tractaments antilliscants segons el material.", es: "Decapado, sellado, abrillantado y tratamientos antideslizantes según el material." } },
    { title: { ca: "Exteriors i accessos", es: "Exteriores y accesos" }, text: { ca: "Molls, voreres, patis i façanes baixes amb recollida d'aigües.", es: "Muelles, aceras, patios y fachadas bajas con recogida de aguas." } },
  ],
  process: [
    { title: { ca: "Prova de superfície", es: "Prueba de superficie" }, text: { ca: "Fem una prova en una zona per triar maquinària, producte i pressió correctes.", es: "Hacemos una prueba en una zona para elegir maquinaria, producto y presión correctos." } },
    { title: { ca: "Planificació", es: "Planificación" }, text: { ca: "Dividim l'espai per fases i horaris per no aturar la teva activitat.", es: "Dividimos el espacio por fases y horarios para no detener tu actividad." } },
    { title: { ca: "Execució", es: "Ejecución" }, text: { ca: "Operadors formats, senyalització de zones humides i control de residus i aigües.", es: "Operarios formados, señalización de zonas húmedas y control de residuos y aguas." } },
    { title: { ca: "Manteniment programat", es: "Mantenimiento programado" }, text: { ca: "Proposem una freqüència per conservar el resultat i allargar la vida del paviment.", es: "Proponemos una frecuencia para conservar el resultado y alargar la vida del pavimento." } },
  ],
  note: { ca: "La maquinària adequada estalvia hores, aigua i desgast del teu paviment.", es: "La maquinaria adecuada ahorra horas, agua y desgaste de tu pavimento." },
};

export const Route = createFileRoute("/serveis/maquinaria")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja amb maquinària especialitzada | Netgar" },
      { name: "description", content: "Fregadores industrials, hidropressió, aspiració, vapor i tractament de paviments per a grans superfícies a Girona." },
      { property: "og:title", content: "Neteja amb maquinària especialitzada | Netgar" },
      { property: "og:description", content: "Grans superfícies netejades amb maquinària pròpia, operadors formats i manteniment programat." },
      { property: "og:url", content: "https://netgar.com/serveis/maquinaria" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/serveis/maquinaria" }],
  }),
  component: () => <SpecializedPage data={DATA} />,
});
