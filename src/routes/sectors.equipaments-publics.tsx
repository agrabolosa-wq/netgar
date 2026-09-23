import { createFileRoute } from "@tanstack/react-router";
import { SpecializedPage, type SpecializedPageData } from "@/components/specialized-page";
import image from "@/assets/home-public-clean.jpg";

const DATA: SpecializedPageData = {
  kicker: { ca: "Sectors · Equipaments públics", es: "Sectores · Equipamientos públicos" },
  title: { ca: "Equipaments públics nets, segurs i documentats.", es: "Equipamientos públicos limpios, seguros y documentados." },
  intro: { ca: "Escoles, centres esportius, edificis administratius i espais culturals amb la traçabilitat i el compliment que exigeix un contracte públic.", es: "Escuelas, centros deportivos, edificios administrativos y espacios culturales con la trazabilidad y el cumplimiento que exige un contrato público." },
  image,
  imageAlt: { ca: "Equipament públic net i lluminós mantingut per Netgar", es: "Equipamiento público limpio y luminoso mantenido por Netgar" },
  highlights: [
    { value: { ca: "Licitacions", es: "Licitaciones" }, label: { ca: "Documentació tècnica, solvència i memòries preparades.", es: "Documentación técnica, solvencia y memorias preparadas." } },
    { value: { ca: "Traçabilitat", es: "Trazabilidad" }, label: { ca: "Registres de tasques, productes i personal per a cada centre.", es: "Registros de tareas, productos y personal para cada centro." } },
    { value: { ca: "Alta rotació", es: "Alta rotación" }, label: { ca: "Protocols per a espais amb gran afluència de persones.", es: "Protocolos para espacios con gran afluencia de personas." } },
    { value: { ca: "ISO 14001", es: "ISO 14001" }, label: { ca: "Criteris ambientals aplicats a productes i residus.", es: "Criterios ambientales aplicados a productos y residuos." } },
  ],
  includes: [
    { title: { ca: "Centres educatius", es: "Centros educativos" }, text: { ca: "Aules, menjadors, gimnasos i lavabos amb desinfecció adaptada a infants.", es: "Aulas, comedores, gimnasios y aseos con desinfección adaptada a la infancia." } },
    { title: { ca: "Instal·lacions esportives", es: "Instalaciones deportivas" }, text: { ca: "Vestidors, dutxes i paviments esportius amb tractament antilliscant i control de fongs.", es: "Vestuarios, duchas y pavimentos deportivos con tratamiento antideslizante y control de hongos." } },
    { title: { ca: "Edificis administratius", es: "Edificios administrativos" }, text: { ca: "Oficines municipals, arxius i atenció al públic amb horaris compatibles amb el servei.", es: "Oficinas municipales, archivos y atención al público con horarios compatibles con el servicio." } },
    { title: { ca: "Espais culturals", es: "Espacios culturales" }, text: { ca: "Biblioteques, sales d'actes i museus amb cura especial de materials sensibles.", es: "Bibliotecas, salas de actos y museos con cuidado especial de materiales sensibles." } },
    { title: { ca: "Zones exteriors", es: "Zonas exteriores" }, text: { ca: "Patis, accessos i porxos amb maquinària adequada i gestió de residus.", es: "Patios, accesos y porches con maquinaria adecuada y gestión de residuos." } },
    { title: { ca: "Informes per a l'administració", es: "Informes para la administración" }, text: { ca: "Comunicació periòdica amb el responsable municipal i indicadors de compliment.", es: "Comunicación periódica con el responsable municipal e indicadores de cumplimiento." } },
  ],
  process: [
    { title: { ca: "Estudi del plec", es: "Estudio del pliego" }, text: { ca: "Analitzem requisits tècnics, hores exigides i criteris de valoració del contracte.", es: "Analizamos requisitos técnicos, horas exigidas y criterios de valoración del contrato." } },
    { title: { ca: "Memòria tècnica", es: "Memoria técnica" }, text: { ca: "Preparem el pla de neteja, mitjans, maquinària i formació que es compromet per escrit.", es: "Preparamos el plan de limpieza, medios, maquinaria y formación que se compromete por escrito." } },
    { title: { ca: "Implantació per centres", es: "Implantación por centros" }, text: { ca: "Assignem equips per centre amb un coordinador responsable del conjunt.", es: "Asignamos equipos por centro con un coordinador responsable del conjunto." } },
    { title: { ca: "Control documental", es: "Control documental" }, text: { ca: "Registres, auditories internes i evidències sempre disponibles per a l'ens contractant.", es: "Registros, auditorías internas y evidencias siempre disponibles para el ente contratante." } },
  ],
  note: { ca: "Compliment, transparència i continuïtat: els tres requisits d'un servei públic ben fet.", es: "Cumplimiento, transparencia y continuidad: los tres requisitos de un servicio público bien hecho." },
};

export const Route = createFileRoute("/sectors/equipaments-publics")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja d'equipaments públics i licitacions | Netgar" },
      { name: "description", content: "Neteja d'escoles, poliesportius, edificis administratius i espais culturals amb traçabilitat i compliment de plecs." },
      { property: "og:title", content: "Neteja d'equipaments públics | Netgar" },
      { property: "og:description", content: "Protocols documentats, memòries tècniques i control per a contractes públics." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/sectors/equipaments-publics" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/sectors/equipaments-publics" }],
  }),
  component: () => <SpecializedPage data={DATA} />,
});
