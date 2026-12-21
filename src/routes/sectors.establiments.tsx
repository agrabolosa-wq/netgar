import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";
const image = "https://images.pexels.com/photos/6375553/pexels-photo-6375553.jpeg?auto=compress&cs=tinysrgb&w=1600";

const DATA: ServicePageData = {
  kicker: { ca: "Sectors · Establiments comercials", es: "Sectores · Establecimientos comerciales" },
  title: { ca: "Botigues i restaurants llestos per obrir cada dia.", es: "Tiendas y restaurantes listos para abrir cada día." },
  intro: {
    ca: "Comerç, restauració i cadenes amb molta afluència: neteja i desinfecció compatibles amb el teu APPCC, fetes fora de l'horari de públic perquè el client només vegi el resultat.",
    es: "Comercio, restauración y cadenas con mucha afluencia: limpieza y desinfección compatibles con tu APPCC, hechas fuera del horario de público para que el cliente solo vea el resultado.",
  },
  hero: { src: image, width: 1600, height: 1067, alt: { ca: "Professional de Netgar netejant una zona de manipulació d'aliments", es: "Profesional de Netgar limpiando una zona de manipulación de alimentos" } },
  highlights: [
    { value: { ca: "APPCC", es: "APPCC" }, label: { ca: "Protocols alineats amb el teu pla d'autocontrol.", es: "Protocolos alineados con tu plan de autocontrol." } },
    { value: { ca: "Abans d'obrir", es: "Antes de abrir" }, label: { ca: "Servei abans d'obrir o després de tancar.", es: "Servicio antes de abrir o después de cerrar." } },
    { value: { ca: "Multicentre", es: "Multicentro" }, label: { ca: "El mateix estàndard i els mateixos registres a totes les botigues.", es: "El mismo estándar y los mismos registros en todas las tiendas." } },
    { value: { ca: "Incidències", es: "Incidencias" }, label: { ca: "Resposta ràpida per a serveis extraordinaris.", es: "Respuesta rápida para servicios extraordinarios." } },
  ],
  featureA: {
    kicker: { ca: "Davant del client", es: "Delante del cliente" },
    title: { ca: "El producte s'ha de veure bé.", es: "El producto tiene que verse bien." },
    text: { ca: "Aparadors, terres i prestatgeries són el primer que veu qui entra. Els deixem impecables abans que obris la porta.", es: "Escaparates, suelos y estanterías son lo primero que ve quien entra. Los dejamos impecables antes de que abras la puerta." },
    photo: { src: "/media/real/netgar-vidres-aparador.jpg", width: 2000, height: 1333, position: "50% 40%", alt: { ca: "Operari de Netgar netejant l'aparador de vidre d'una botiga", es: "Operario de Netgar limpiando el escaparate de cristal de una tienda" } },
    items: [
      { title: { ca: "Aparadors i vidres", es: "Escaparates y cristales" }, text: { ca: "Interiors i exteriors, sense marques.", es: "Interiores y exteriores, sin marcas." } },
      { title: { ca: "Sala de vendes", es: "Sala de ventas" }, text: { ca: "Terres, prestatgeries i provadors.", es: "Suelos, estanterías y probadores." } },
      { title: { ca: "Lavabos de públic", es: "Aseos de público" }, text: { ca: "Desinfecció, control d'olors i reposició en espais de molt ús.", es: "Desinfección, control de olores y reposición en espacios de mucho uso." } },
    ],
  },
  featureB: {
    kicker: { ca: "Darrere del taulell", es: "Detrás del mostrador" },
    title: { ca: "Higiene alimentària que supera una inspecció.", es: "Higiene alimentaria que supera una inspección." },
    text: { ca: "A cuines, obradors i cambres encaixem el nostre pla amb el teu APPCC i deixem els registres a punt per a sanitat.", es: "En cocinas, obradores y cámaras encajamos nuestro plan con tu APPCC y dejamos los registros a punto para sanidad." },
    items: [
      { title: { ca: "Cuines i obradors", es: "Cocinas y obradores" }, text: { ca: "Desengreixat de superfícies, campanes accessibles i planxes.", es: "Desengrasado de superficies, campanas accesibles y planchas." } },
      { title: { ca: "Cambres i magatzem", es: "Cámaras y almacén" }, text: { ca: "Cambres fredes, prestatgeries i recepció de mercaderia.", es: "Cámaras frías, estanterías y recepción de mercancía." } },
      { title: { ca: "Registres per a inspecció", es: "Registros para inspección" }, text: { ca: "Fitxes de producte i checklists signats disponibles.", es: "Fichas de producto y checklists firmados disponibles." } },
    ],
  },
  cards: [
    { title: { ca: "Servei invisible", es: "Servicio invisible" }, text: { ca: "Treballem fora de l'horari comercial per no interferir mai en la venda ni en el servei de sala.", es: "Trabajamos fuera del horario comercial para no interferir nunca en la venta ni en el servicio de sala." } },
    { title: { ca: "Mateix estàndard a tots els locals", es: "Mismo estándar en todos los locales" }, text: { ca: "Per a cadenes i franquícies: un sol protocol, els mateixos registres i un responsable per a tots els centres.", es: "Para cadenas y franquicias: un solo protocolo, los mismos registros y un responsable para todos los centros." } },
  ],
  scope: {
    kicker: { ca: "Què netegem", es: "Qué limpiamos" },
    title: { ca: "De l'aparador a la cambra.", es: "Del escaparate a la cámara." },
    items: [
      { title: { ca: "Aparadors", es: "Escaparates" }, text: { ca: "Vidres i expositors.", es: "Cristales y expositores." } },
      { title: { ca: "Sala de vendes", es: "Sala de ventas" }, text: { ca: "Terres, prestatgeries i provadors.", es: "Suelos, estanterías y probadores." } },
      { title: { ca: "Cuines i obradors", es: "Cocinas y obradores" }, text: { ca: "Superfícies de manipulació i equips.", es: "Superficies de manipulación y equipos." } },
      { title: { ca: "Cambres i magatzem", es: "Cámaras y almacén" }, text: { ca: "Fred, sec i recepció.", es: "Frío, seco y recepción." } },
      { title: { ca: "Lavabos", es: "Aseos" }, text: { ca: "De públic i de personal.", es: "De público y de personal." } },
      { title: { ca: "Terrasses i exteriors", es: "Terrazas y exteriores" }, text: { ca: "Mobiliari, paviments i entrades.", es: "Mobiliario, pavimentos y entradas." } },
    ],
  },
};

export const Route = createFileRoute("/sectors/establiments")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja d'establiments comercials i restauració | Netgar" },
      { name: "description", content: "Neteja i desinfecció de botigues, restaurants i cadenes compatible amb APPCC, fora de l'horari de públic." },
      { property: "og:title", content: "Neteja d'establiments comercials i restauració | Netgar" },
      { property: "og:description", content: "Protocols APPCC, servei en pre-obertura i registres llestos per inspecció." },
      { property: "og:url", content: "https://netgar.com/sectors/establiments" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/sectors/establiments" }],
  }),
  component: () => <ServicePage data={DATA} />,
});
