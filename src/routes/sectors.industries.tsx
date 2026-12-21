import { createFileRoute } from "@tanstack/react-router";
import { SpecializedPage, type SpecializedPageData } from "@/components/specialized-page";
import image from "@/assets/netgar-history-growth-mujer-lis.jpg";

const DATA: SpecializedPageData = {
  kicker: { ca: "Sectors · Indústries", es: "Sectores · Industrias" },
  title: { ca: "Neteja industrial que no atura la producció.", es: "Limpieza industrial que no detiene la producción." },
  intro: { ca: "Plantes de producció, magatzems i zones tècniques netejades amb protocols escrits, torns adaptats i registres que resisteixen una auditoria.", es: "Plantas de producción, almacenes y zonas técnicas limpiadas con protocolos escritos, turnos adaptados y registros que resisten una auditoría." },
  image,
  imageAlt: { ca: "Professional de Netgar netejant una nau industrial", es: "Profesional de Netgar limpiando una nave industrial" },
  bandImage: { src: "/media/real/netgar-altura-brac-ploma.jpg", alt: { ca: "Braç ploma desplegat davant de la façana d'un edifici industrial, amb un operari de Netgar netejant des de la cistella", es: "Brazo pluma desplegado ante la fachada de un edificio industrial, con un operario de Netgar limpiando desde la cesta" } },
  highlights: [
    { value: { ca: "24/7", es: "24/7" }, label: { ca: "Torns de matí, tarda, nit i caps de setmana segons la teva producció.", es: "Turnos de mañana, tarde, noche y fines de semana según tu producción." } },
    { value: { ca: "ISO 9001", es: "ISO 9001" }, label: { ca: "Procediments certificats i control documental de cada servei.", es: "Procedimientos certificados y control documental de cada servicio." } },
    { value: { ca: "ISO 14001", es: "ISO 14001" }, label: { ca: "Gestió ambiental, dosificació controlada i residus segregats.", es: "Gestión ambiental, dosificación controlada y residuos segregados." } },
    { value: { ca: "0 aturades", es: "0 paradas" }, label: { ca: "Planificació coordinada amb manteniment i caps de línia.", es: "Planificación coordinada con mantenimiento y jefes de línea." } },
  ],
  includes: [
    { title: { ca: "Naus i zones de producció", es: "Naves y zonas de producción" }, text: { ca: "Terres, estructures, canalitzacions i perímetre de màquines amb productes compatibles amb cada superfície.", es: "Suelos, estructuras, canalizaciones y perímetro de máquinas con productos compatibles con cada superficie." } },
    { title: { ca: "Neteja tècnica de maquinària", es: "Limpieza técnica de maquinaria" }, text: { ca: "Desengreixat i neteja d'equips amb bloqueig i etiquetatge acordat amb el teu equip de manteniment.", es: "Desengrase y limpieza de equipos con bloqueo y etiquetado acordado con tu equipo de mantenimiento." } },
    { title: { ca: "Magatzems i logística", es: "Almacenes y logística" }, text: { ca: "Passadissos, molls de càrrega, prestatgeries i zones de pas amb maquinària fregadora-aspiradora.", es: "Pasillos, muelles de carga, estanterías y zonas de paso con maquinaria fregadora-aspiradora." } },
    { title: { ca: "Àrees socials i vestidors", es: "Áreas sociales y vestuarios" }, text: { ca: "Menjadors, lavabos i vestidors amb desinfecció diària i control de consumibles.", es: "Comedores, aseos y vestuarios con desinfección diaria y control de consumibles." } },
    { title: { ca: "Aturades i grans neteges", es: "Paradas y grandes limpiezas" }, text: { ca: "Equips reforçats per a aturades tècniques, canvis de format o posades en marxa.", es: "Equipos reforzados para paradas técnicas, cambios de formato o puestas en marcha." } },
    { title: { ca: "Registres i traçabilitat", es: "Registros y trazabilidad" }, text: { ca: "Parts de treball, checklists signats i informes periòdics disponibles per a clients i auditors.", es: "Partes de trabajo, checklists firmados e informes periódicos disponibles para clientes y auditores." } },
  ],
  process: [
    { title: { ca: "Visita a planta", es: "Visita a planta" }, text: { ca: "Recorrem la instal·lació amb tu, identifiquem riscos, superfícies crítiques i finestres horàries reals.", es: "Recorremos la instalación contigo, identificamos riesgos, superficies críticas y ventanas horarias reales." } },
    { title: { ca: "Protocol escrit", es: "Protocolo escrito" }, text: { ca: "Definim freqüències, productes, dosificacions, EPIs i responsables per a cada zona.", es: "Definimos frecuencias, productos, dosificaciones, EPIs y responsables para cada zona." } },
    { title: { ca: "Equip format", es: "Equipo formado" }, text: { ca: "Assignem un equip fix amb formació en PRL, espais industrials i ús de maquinària.", es: "Asignamos un equipo fijo con formación en PRL, espacios industriales y uso de maquinaria." } },
    { title: { ca: "Control i millora", es: "Control y mejora" }, text: { ca: "Supervisions periòdiques, indicadors de qualitat i revisió conjunta del pla cada trimestre.", es: "Supervisiones periódicas, indicadores de calidad y revisión conjunta del plan cada trimestre." } },
  ],
  note: { ca: "Treballem amb protocols documentats i personal format en prevenció de riscos industrials.", es: "Trabajamos con protocolos documentados y personal formado en prevención de riesgos industriales." },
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
  component: () => <SpecializedPage data={DATA} />,
});
