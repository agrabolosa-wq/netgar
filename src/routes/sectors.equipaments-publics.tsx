import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";
const image = "https://images.pexels.com/photos/6345058/pexels-photo-6345058.jpeg?auto=compress&cs=tinysrgb&w=1600";

const DATA: ServicePageData = {
  kicker: { ca: "Sectors · Equipaments públics", es: "Sectores · Equipamientos públicos" },
  title: { ca: "Equipaments públics nets, segurs i documentats.", es: "Equipamientos públicos limpios, seguros y documentados." },
  intro: {
    ca: "Escoles, instal·lacions esportives, edificis administratius i espais culturals, amb la traçabilitat i el compliment que exigeix un contracte públic.",
    es: "Escuelas, instalaciones deportivas, edificios administrativos y espacios culturales, con la trazabilidad y el cumplimiento que exige un contrato público.",
  },
  hero: { src: image, width: 1600, height: 1067, alt: { ca: "Equipament públic net i lluminós mantingut per Netgar", es: "Equipamiento público limpio y luminoso mantenido por Netgar" } },
  highlights: [
    { value: { ca: "Licitacions", es: "Licitaciones" }, label: { ca: "Memòria tècnica i documentació preparades.", es: "Memoria técnica y documentación preparadas." } },
    { value: { ca: "Traçabilitat", es: "Trazabilidad" }, label: { ca: "Registres de tasques, productes i personal per centre.", es: "Registros de tareas, productos y personal por centro." } },
    { value: { ca: "Alta afluència", es: "Alta afluencia" }, label: { ca: "Protocols per a espais amb molta gent.", es: "Protocolos para espacios con mucha gente." } },
    { value: { ca: "ISO 14001", es: "ISO 14001" }, label: { ca: "Criteris ambientals en productes i residus.", es: "Criterios ambientales en productos y residuos." } },
  ],
  featureA: {
    kicker: { ca: "Espais", es: "Espacios" },
    title: { ca: "Cada equipament té el seu ritme.", es: "Cada equipamiento tiene su ritmo." },
    text: { ca: "Una escola, un pavelló i una biblioteca no es netegen igual. Adaptem freqüències, productes i horaris a l'ús real de cada centre.", es: "Una escuela, un pabellón y una biblioteca no se limpian igual. Adaptamos frecuencias, productos y horarios al uso real de cada centro." },
    photo: { src: "https://images.pexels.com/photos/10036827/pexels-photo-10036827.jpeg?auto=compress&cs=tinysrgb&w=1600", width: 1067, height: 1600, alt: { ca: "Aula d'escola neta i plena de llum", es: "Aula de escuela limpia y llena de luz" } },
    items: [
      { title: { ca: "Centres educatius", es: "Centros educativos" }, text: { ca: "Aules, menjadors, gimnasos i lavabos, amb productes adequats per a infants.", es: "Aulas, comedores, gimnasios y aseos, con productos adecuados para niños." } },
      { title: { ca: "Instal·lacions esportives", es: "Instalaciones deportivas" }, text: { ca: "Vestidors, dutxes i paviments esportius amb control de fongs.", es: "Vestuarios, duchas y pavimentos deportivos con control de hongos." } },
      { title: { ca: "Edificis i espais culturals", es: "Edificios y espacios culturales" }, text: { ca: "Oficines municipals, biblioteques i sales amb cura dels materials.", es: "Oficinas municipales, bibliotecas y salas con cuidado de los materiales." } },
    ],
  },
  featureB: {
    kicker: { ca: "Contracte públic", es: "Contrato público" },
    title: { ca: "El que es compromet al plec, es compleix i es demostra.", es: "Lo que se compromete en el pliego, se cumple y se demuestra." },
    text: { ca: "Preparem la memòria tècnica amb mitjans realistes i després en deixem evidència a cada centre, perquè l'ens contractant ho pugui comprovar quan vulgui.", es: "Preparamos la memoria técnica con medios realistas y después dejamos evidencia en cada centro, para que el ente contratante lo pueda comprobar cuando quiera." },
    photo: { src: "https://images.pexels.com/photos/35758721/pexels-photo-35758721.jpeg?auto=compress&cs=tinysrgb&w=1600", width: 1600, height: 1067, alt: { ca: "Passadís d'un centre educatiu amb el terra net i brillant", es: "Pasillo de un centro educativo con el suelo limpio y brillante" } },
    items: [
      { title: { ca: "Estudi del plec", es: "Estudio del pliego" }, text: { ca: "Requisits tècnics, hores exigides i criteris de valoració.", es: "Requisitos técnicos, horas exigidas y criterios de valoración." } },
      { title: { ca: "Coordinador del contracte", es: "Coordinador del contrato" }, text: { ca: "Un responsable per al conjunt de centres i equips assignats a cadascun.", es: "Un responsable para el conjunto de centros y equipos asignados a cada uno." } },
      { title: { ca: "Informes per a l'administració", es: "Informes para la administración" }, text: { ca: "Comunicació periòdica i indicadors de compliment.", es: "Comunicación periódica e indicadores de cumplimiento." } },
    ],
  },
  cards: [
    { title: { ca: "Continuïtat del servei", es: "Continuidad del servicio" }, text: { ca: "Suplències cobertes i procediments escrits perquè el servei no depengui d'una sola persona.", es: "Suplencias cubiertas y procedimientos escritos para que el servicio no dependa de una sola persona." } },
    { title: { ca: "Horaris compatibles", es: "Horarios compatibles" }, text: { ca: "Netegem abans de l'obertura, en hores sense activitat o en períodes de vacances, segons el centre.", es: "Limpiamos antes de la apertura, en horas sin actividad o en periodos de vacaciones, según el centro." } },
  ],
  scope: {
    kicker: { ca: "Què inclou", es: "Qué incluye" },
    title: { ca: "Tots els espais d'un equipament.", es: "Todos los espacios de un equipamiento." },
    items: [
      { title: { ca: "Aules i despatxos", es: "Aulas y despachos" }, text: { ca: "Taules, terres i punts de contacte.", es: "Mesas, suelos y puntos de contacto." } },
      { title: { ca: "Menjadors", es: "Comedores" }, text: { ca: "Neteja i desinfecció després de cada servei.", es: "Limpieza y desinfección después de cada servicio." } },
      { title: { ca: "Vestidors i dutxes", es: "Vestuarios y duchas" }, text: { ca: "Desinfecció i control de fongs.", es: "Desinfección y control de hongos." } },
      { title: { ca: "Atenció al públic", es: "Atención al público" }, text: { ca: "Vestíbuls, taulells i sales d'espera.", es: "Vestíbulos, mostradores y salas de espera." } },
      { title: { ca: "Vidres i altures", es: "Cristales y alturas" }, text: { ca: "Vidres, lluminàries i estructures.", es: "Cristales, luminarias y estructuras." } },
      { title: { ca: "Exteriors", es: "Exteriores" }, text: { ca: "Patis, accessos i porxos.", es: "Patios, accesos y porches." } },
    ],
  },
};

export const Route = createFileRoute("/sectors/equipaments-publics")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja d'equipaments públics i licitacions | Netgar" },
      { name: "description", content: "Neteja d'escoles, poliesportius, edificis administratius i espais culturals amb traçabilitat i compliment de plecs." },
      { property: "og:title", content: "Neteja d'equipaments públics | Netgar" },
      { property: "og:description", content: "Protocols documentats, memòries tècniques i control per a contractes públics." },
      { property: "og:url", content: "https://netgar.com/sectors/equipaments-publics" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/sectors/equipaments-publics" }],
  }),
  component: () => <ServicePage data={DATA} />,
});
