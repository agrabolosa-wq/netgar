import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";

const DATA: ServicePageData = {
  kicker: { ca: "Servei complementari · Maquinària especialitzada", es: "Servicio complementario · Maquinaria especializada" },
  title: { ca: "Superfícies grans, resultats que es veuen.", es: "Superficies grandes, resultados que se ven." },
  intro: {
    ca: "Fregadores, hidropressió, aspiració industrial i vapor per a paviments i instal·lacions que una neteja manual no pot resoldre. Triem la màquina segons la superfície i la brutícia, i la fem servir personal format.",
    es: "Fregadoras, hidropresión, aspiración industrial y vapor para pavimentos e instalaciones que una limpieza manual no puede resolver. Elegimos la máquina según la superficie y la suciedad, y la utiliza personal formado.",
  },
  hero: { src: "/media/real/netgar-maquinaria-fregadora.jpg", width: 2000, height: 1333, position: "45% 50%", alt: { ca: "Operària de Netgar netejant el paviment d'un vestíbul amb una fregadora", es: "Operaria de Netgar limpiando el pavimento de un vestíbulo con una fregadora" } },
  highlights: [
    { value: { ca: "Parc propi", es: "Parque propio" }, label: { ca: "Maquinària mantinguda i operada per personal format.", es: "Maquinaria mantenida y operada por personal formado." } },
    { value: { ca: "Menys aigua", es: "Menos agua" }, label: { ca: "Dosificació controlada i recollida de l'aigua bruta.", es: "Dosificación controlada y recogida del agua sucia." } },
    { value: { ca: "Gran superfície", es: "Gran superficie" }, label: { ca: "Naus, aparcaments i vestíbuls en una sola intervenció planificada.", es: "Naves, aparcamientos y vestíbulos en una sola intervención planificada." } },
    { value: { ca: "Acabat uniforme", es: "Acabado uniforme" }, label: { ca: "Resultat homogeni, sense marques ni zones oblidades.", es: "Resultado homogéneo, sin marcas ni zonas olvidadas." } },
  ],
  featureA: {
    kicker: { ca: "Equips", es: "Equipos" },
    title: { ca: "La màquina adequada per a cada superfície.", es: "La máquina adecuada para cada superficie." },
    text: { ca: "Abans de començar fem una prova en una zona petita per ajustar la màquina, el producte i la pressió al material del teu paviment.", es: "Antes de empezar hacemos una prueba en una zona pequeña para ajustar la máquina, el producto y la presión al material de tu pavimento." },
    photo: { src: "/media/real/netgar-maquinaria-fregadora-passadis.jpg", width: 941, height: 1672, position: "50% 42%", alt: { ca: "Operari amb bata i còfia netejant amb fregadora el paviment d'un passadís d'entorn controlat", es: "Operario con bata y cofia limpiando con fregadora el pavimento de un pasillo de entorno controlado" } },
    items: [
      { title: { ca: "Fregadores", es: "Fregadoras" }, text: { ca: "Fregat i aspiració en una sola passada, des de vestíbuls fins a naus i aparcaments.", es: "Fregado y aspiración en una sola pasada, desde vestíbulos hasta naves y aparcamientos." } },
      { title: { ca: "Hidropressió", es: "Hidropresión" }, text: { ca: "Aigua a alta pressió, freda o calenta, per a greix, ciment o brutícia incrustada.", es: "Agua a alta presión, fría o caliente, para grasa, cemento o suciedad incrustada." } },
      { title: { ca: "Aspiració industrial", es: "Aspiración industrial" }, text: { ca: "Aspiradors de gran cabal per a pols, encenalls, líquids i residus de procés.", es: "Aspiradores de gran caudal para polvo, virutas, líquidos y residuos de proceso." } },
      { title: { ca: "Vapor i injecció-extracció", es: "Vapor e inyección-extracción" }, text: { ca: "Desinfecció amb vapor i neteja en profunditat de moquetes i tapisseries.", es: "Desinfección con vapor y limpieza en profundidad de moquetas y tapicerías." } },
    ],
  },
  featureB: {
    kicker: { ca: "Seguretat i planificació", es: "Seguridad y planificación" },
    title: { ca: "Treballem per fases, sense aturar la teva activitat.", es: "Trabajamos por fases, sin parar tu actividad." },
    text: { ca: "Dividim l'espai en zones i horaris perquè la neteja convisqui amb la feina de cada dia, i deixem el paviment sec i segur abans d'obrir-lo de nou.", es: "Dividimos el espacio en zonas y horarios para que la limpieza conviva con el trabajo de cada día, y dejamos el pavimento seco y seguro antes de abrirlo de nuevo." },
    items: [
      { title: { ca: "Senyalització", es: "Señalización" }, text: { ca: "Zones humides abalisades i passos alternatius mentre treballem.", es: "Zonas húmedas balizadas y pasos alternativos mientras trabajamos." } },
      { title: { ca: "Aigües i residus", es: "Aguas y residuos" }, text: { ca: "Recollim l'aigua bruta i gestionem els residus segons la normativa ambiental.", es: "Recogemos el agua sucia y gestionamos los residuos según la normativa ambiental." } },
      { title: { ca: "Coordinació d'activitats (CAE)", es: "Coordinación de actividades (CAE)" }, text: { ca: "Documentació de l'equip i de la maquinària lliurada abans d'entrar.", es: "Documentación del equipo y de la maquinaria entregada antes de entrar." } },
    ],
  },
  cards: [
    { title: { ca: "Operadors formats", es: "Operadores formados" }, text: { ca: "Qui condueix una fregadora o fa servir la hidropressió sap fer-ho amb seguretat i coneix els límits de cada paviment.", es: "Quien conduce una fregadora o usa la hidropresión sabe hacerlo con seguridad y conoce los límites de cada pavimento." } },
    { title: { ca: "Puntual o programat", es: "Puntual o programado" }, text: { ca: "Una neteja de xoc quan cal o un manteniment periòdic que allarga la vida del paviment, a l'horari que menys molesti.", es: "Una limpieza de choque cuando hace falta o un mantenimiento periódico que alarga la vida del pavimento, en el horario que menos moleste." } },
  ],
  scope: {
    kicker: { ca: "Què netegem", es: "Qué limpiamos" },
    title: { ca: "Allà on una baieta no arriba.", es: "Donde una bayeta no llega." },
    items: [
      { title: { ca: "Naus i magatzems", es: "Naves y almacenes" }, text: { ca: "Paviments industrials, passadissos de prestatgeria i molls de càrrega.", es: "Pavimentos industriales, pasillos de estantería y muelles de carga." } },
      { title: { ca: "Vestíbuls i zones de pas", es: "Vestíbulos y zonas de paso" }, text: { ca: "Grans superfícies d'ús intens en edificis, centres i equipaments.", es: "Grandes superficies de uso intenso en edificios, centros y equipamientos." } },
      { title: { ca: "Aparcaments", es: "Aparcamientos" }, text: { ca: "Formigó, rampes i taques d'oli en garatges i soterranis.", es: "Hormigón, rampas y manchas de aceite en garajes y sótanos." } },
      { title: { ca: "Tractament de paviments", es: "Tratamiento de pavimentos" }, text: { ca: "Decapat, segellat, abrillantat i tractaments antilliscants segons el material.", es: "Decapado, sellado, abrillantado y tratamientos antideslizantes según el material." } },
      { title: { ca: "Moquetes i tapisseries", es: "Moquetas y tapicerías" }, text: { ca: "Injecció-extracció per recuperar teixits d'oficines i sales.", es: "Inyección-extracción para recuperar tejidos de oficinas y salas." } },
      { title: { ca: "Exteriors i accessos", es: "Exteriores y accesos" }, text: { ca: "Molls, voreres, patis i façanes baixes amb recollida d'aigües.", es: "Muelles, aceras, patios y fachadas bajas con recogida de aguas." } },
    ],
  },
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
  component: () => <ServicePage data={DATA} />,
});
