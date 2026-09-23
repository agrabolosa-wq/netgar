import { createFileRoute } from "@tanstack/react-router";
import { SpecializedPage, type SpecializedPageData } from "@/components/specialized-page";
import image from "@/assets/netgar-food-uniforme.jpg";

const DATA: SpecializedPageData = {
  kicker: { ca: "Sectors · Establiments comercials", es: "Sectores · Establecimientos comerciales" },
  title: { ca: "Botigues i restaurants llestos per obrir cada dia.", es: "Tiendas y restaurantes listos para abrir cada día." },
  intro: { ca: "Comerç, restauració i cadenes amb alta afluència: neteja i desinfecció compatible amb APPCC, feta fora de l'horari de públic.", es: "Comercio, restauración y cadenas con alta afluencia: limpieza y desinfección compatible con APPCC, realizada fuera del horario de público." },
  image,
  imageAlt: { ca: "Professional de Netgar netejant una zona de manipulació d'aliments", es: "Profesional de Netgar limpiando una zona de manipulación de alimentos" },
  highlights: [
    { value: { ca: "APPCC", es: "APPCC" }, label: { ca: "Protocols alineats amb el teu pla d'autocontrol alimentari.", es: "Protocolos alineados con tu plan de autocontrol alimentario." } },
    { value: { ca: "Pre-obertura", es: "Preapertura" }, label: { ca: "Servei abans d'obrir o després de tancar, sense molestar clients.", es: "Servicio antes de abrir o después de cerrar, sin molestar a clientes." } },
    { value: { ca: "Multi-centre", es: "Multicentro" }, label: { ca: "Mateix estàndard i mateixos registres a totes les botigues.", es: "Mismo estándar y mismos registros en todas las tiendas." } },
    { value: { ca: "Resposta 24 h", es: "Respuesta 24 h" }, label: { ca: "Cobertura d'incidències i serveis extraordinaris.", es: "Cobertura de incidencias y servicios extraordinarios." } },
  ],
  includes: [
    { title: { ca: "Sala de vendes i aparadors", es: "Sala de ventas y escaparates" }, text: { ca: "Terres, prestatgeries, provadors i vidres perquè el producte sempre es vegi bé.", es: "Suelos, estanterías, probadores y cristales para que el producto siempre luzca." } },
    { title: { ca: "Cuines i obradors", es: "Cocinas y obradores" }, text: { ca: "Desengreixat de superfícies, campanes accessibles, planxes i zones de manipulació.", es: "Desengrase de superficies, campanas accesibles, planchas y zonas de manipulación." } },
    { title: { ca: "Cambres i magatzem", es: "Cámaras y almacén" }, text: { ca: "Neteja de cambres fredes, prestatgeries i zones de recepció de mercaderia.", es: "Limpieza de cámaras frías, estanterías y zonas de recepción de mercancía." } },
    { title: { ca: "Lavabos de públic", es: "Aseos de público" }, text: { ca: "Desinfecció, control d'olors i reposició constant en espais de molt ús.", es: "Desinfección, control de olores y reposición constante en espacios de mucho uso." } },
    { title: { ca: "Terrasses i exteriors", es: "Terrazas y exteriores" }, text: { ca: "Mobiliari, paviments i entrades amb hidropressió quan cal.", es: "Mobiliario, pavimentos y entradas con hidropresión cuando es necesario." } },
    { title: { ca: "Registres per inspecció", es: "Registros para inspección" }, text: { ca: "Fitxes de producte, fitxes tècniques i checklists signats disponibles davant sanitat.", es: "Fichas de producto, fichas técnicas y checklists firmados disponibles ante sanidad." } },
  ],
  process: [
    { title: { ca: "Visita a l'establiment", es: "Visita al establecimiento" }, text: { ca: "Analitzem afluència, horaris i punts crítics d'higiene del teu local.", es: "Analizamos afluencia, horarios y puntos críticos de higiene de tu local." } },
    { title: { ca: "Protocol compatible", es: "Protocolo compatible" }, text: { ca: "Encaixem el nostre pla amb el teu APPCC i amb els requisits de la teva marca.", es: "Encajamos nuestro plan con tu APPCC y con los requisitos de tu marca." } },
    { title: { ca: "Servei invisible", es: "Servicio invisible" }, text: { ca: "Treballem fora d'horari comercial per no interferir en la venda ni el servei.", es: "Trabajamos fuera del horario comercial para no interferir en la venta ni el servicio." } },
    { title: { ca: "Auditoria interna", es: "Auditoría interna" }, text: { ca: "Revisions periòdiques amb informe i accions correctives quan detectem desviacions.", es: "Revisiones periódicas con informe y acciones correctivas cuando detectamos desviaciones." } },
  ],
  note: { ca: "La higiene d'un establiment és part de la seva marca: la cuidem com si fos nostra.", es: "La higiene de un establecimiento es parte de su marca: la cuidamos como si fuera nuestra." },
};

export const Route = createFileRoute("/sectors/establiments")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja d'establiments comercials i restauració | Netgar" },
      { name: "description", content: "Neteja i desinfecció de botigues, restaurants i cadenes compatible amb APPCC, fora de l'horari de públic." },
      { property: "og:title", content: "Neteja d'establiments comercials i restauració | Netgar" },
      { property: "og:description", content: "Protocols APPCC, servei en pre-obertura i registres llestos per inspecció." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/sectors/establiments" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/sectors/establiments" }],
  }),
  component: () => <SpecializedPage data={DATA} />,
});
