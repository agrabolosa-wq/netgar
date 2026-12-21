import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";
const image = "https://images.pexels.com/photos/236705/pexels-photo-236705.jpeg?auto=compress&cs=tinysrgb&w=1600";

const DATA: ServicePageData = {
  kicker: { ca: "Sectors · Indústries", es: "Sectores · Industrias" },
  title: { ca: "Neteja industrial que no atura la producció.", es: "Limpieza industrial que no para la producción." },
  intro: {
    ca: "Plantes de producció, magatzems i zones tècniques netejats amb protocols escrits, torns adaptats a la teva producció i registres que resisteixen una auditoria.",
    es: "Plantas de producción, almacenes y zonas técnicas limpiados con protocolos escritos, turnos adaptados a tu producción y registros que resisten una auditoría.",
  },
  hero: { src: image, width: 1600, height: 1067, alt: { ca: "Professional de Netgar netejant una nau industrial", es: "Profesional de Netgar limpiando una nave industrial" } },
  highlights: [
    { value: { ca: "Al teu torn", es: "A tu turno" }, label: { ca: "Matí, tarda, nit o cap de setmana, segons la producció.", es: "Mañana, tarde, noche o fin de semana, según la producción." } },
    { value: { ca: "ISO 9001", es: "ISO 9001" }, label: { ca: "Procediments certificats i control documental de cada servei.", es: "Procedimientos certificados y control documental de cada servicio." } },
    { value: { ca: "ISO 14001", es: "ISO 14001" }, label: { ca: "Dosificació controlada i residus segregats.", es: "Dosificación controlada y residuos segregados." } },
    { value: { ca: "CAE en regla", es: "CAE en regla" }, label: { ca: "Coordinació d'activitats tancada abans d'entrar a planta.", es: "Coordinación de actividades cerrada antes de entrar en planta." } },
  ],
  featureA: {
    kicker: { ca: "A planta", es: "En planta" },
    title: { ca: "Del terra de producció a l'estructura de la nau.", es: "Del suelo de producción a la estructura de la nave." },
    text: { ca: "Adaptem productes i mètodes a cada superfície i a cada procés, i ens coordinem amb manteniment i caps de línia perquè la neteja encaixi amb la producció.", es: "Adaptamos productos y métodos a cada superficie y a cada proceso, y nos coordinamos con mantenimiento y jefes de línea para que la limpieza encaje con la producción." },
    photo: { src: "/media/real/netgar-altura-brac-ploma.jpg", width: 1205, height: 1600, alt: { ca: "Braç ploma desplegat davant de la façana d'un edifici industrial, amb un operari de Netgar netejant des de la cistella", es: "Brazo pluma desplegado ante la fachada de un edificio industrial, con un operario de Netgar limpiando desde la cesta" } },
    items: [
      { title: { ca: "Naus i zones de producció", es: "Naves y zonas de producción" }, text: { ca: "Terres, estructures, canalitzacions i perímetre de màquines.", es: "Suelos, estructuras, canalizaciones y perímetro de máquinas." } },
      { title: { ca: "Neteja tècnica de maquinària", es: "Limpieza técnica de maquinaria" }, text: { ca: "Desengreixat d'equips amb bloqueig i etiquetatge acordat amb manteniment.", es: "Desengrasado de equipos con bloqueo y etiquetado acordado con mantenimiento." } },
      { title: { ca: "Treballs en altura", es: "Trabajos en altura" }, text: { ca: "Façanes, vidres i estructures amb plataformes elevadores i personal format.", es: "Fachadas, cristales y estructuras con plataformas elevadoras y personal formado." } },
    ],
  },
  featureB: {
    kicker: { ca: "Seguretat i control", es: "Seguridad y control" },
    title: { ca: "Protocols escrits, no bones intencions.", es: "Protocolos escritos, no buenas intenciones." },
    text: { ca: "Cada zona té definides les freqüències, els productes, els EPIs i el responsable. Ho deixem per escrit i ho revisem amb tu periòdicament.", es: "Cada zona tiene definidas las frecuencias, los productos, los EPIs y el responsable. Lo dejamos por escrito y lo revisamos contigo periódicamente." },
    items: [
      { title: { ca: "Coordinació d'activitats (CAE)", es: "Coordinación de actividades (CAE)" }, text: { ca: "Documentació, formació i riscos compartits amb la teva prevenció.", es: "Documentación, formación y riesgos compartidos con tu prevención." } },
      { title: { ca: "Registres i traçabilitat", es: "Registros y trazabilidad" }, text: { ca: "Parts de treball i checklists signats, disponibles per a clients i auditors.", es: "Partes de trabajo y checklists firmados, disponibles para clientes y auditores." } },
      { title: { ca: "Supervisió periòdica", es: "Supervisión periódica" }, text: { ca: "Visites de control i revisió conjunta del pla de neteja.", es: "Visitas de control y revisión conjunta del plan de limpieza." } },
    ],
  },
  cards: [
    { title: { ca: "Un equip fix a la teva planta", es: "Un equipo fijo en tu planta" }, text: { ca: "Les mateixes persones cada dia, formades en prevenció de riscos, espais industrials i ús de maquinària.", es: "Las mismas personas cada día, formadas en prevención de riesgos, espacios industriales y uso de maquinaria." } },
    { title: { ca: "Aturades i grans neteges", es: "Paradas y grandes limpiezas" }, text: { ca: "Equips reforçats per a aturades tècniques, canvis de format o posades en marxa, planificats amb antelació.", es: "Equipos reforzados para paradas técnicas, cambios de formato o puestas en marcha, planificados con antelación." } },
  ],
  scope: {
    kicker: { ca: "Què netegem", es: "Qué limpiamos" },
    title: { ca: "Tota la planta, de la línia al vestidor.", es: "Toda la planta, de la línea al vestuario." },
    items: [
      { title: { ca: "Zones de producció", es: "Zonas de producción" }, text: { ca: "Paviments, perímetre de màquines i canalitzacions.", es: "Pavimentos, perímetro de máquinas y canalizaciones." } },
      { title: { ca: "Magatzems i logística", es: "Almacenes y logística" }, text: { ca: "Passadissos, molls de càrrega i prestatgeries amb fregadora.", es: "Pasillos, muelles de carga y estanterías con fregadora." } },
      { title: { ca: "Estructures i altures", es: "Estructuras y alturas" }, text: { ca: "Bigues, lluminàries i façanes amb plataformes.", es: "Vigas, luminarias y fachadas con plataformas." } },
      { title: { ca: "Àrees socials i vestidors", es: "Áreas sociales y vestuarios" }, text: { ca: "Menjadors, lavabos i vestidors amb desinfecció diària.", es: "Comedores, aseos y vestuarios con desinfección diaria." } },
      { title: { ca: "Oficines de planta", es: "Oficinas de planta" }, text: { ca: "Despatxos, sales i zones d'atenció.", es: "Despachos, salas y zonas de atención." } },
      { title: { ca: "Espais confinats", es: "Espacios confinados" }, text: { ca: "Dipòsits, sitges i fosses amb protocol específic.", es: "Depósitos, silos y fosos con protocolo específico." } },
    ],
  },
};

export const Route = createFileRoute("/sectors/industries")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja industrial per a indústries | Netgar" },
      { name: "description", content: "Neteja industrial a Olot i Girona: plantes de producció, magatzems, maquinària i aturades tècniques amb protocols certificats." },
      { property: "og:title", content: "Neteja industrial per a indústries | Netgar" },
      { property: "og:description", content: "Protocols escrits, torns adaptats i registres auditables per a plantes de producció i magatzems." },
      { property: "og:url", content: "https://netgar.com/sectors/industries" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/sectors/industries" }],
  }),
  component: () => <ServicePage data={DATA} />,
});
