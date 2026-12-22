import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";

// Pàgina d'accés directe (no surt al menú): formació en neteja professional per a equips propis o externs.
const DATA: ServicePageData = {
  kicker: { ca: "Consultoria · Formació en neteja", es: "Consultoría · Formación en limpieza" },
  title: { ca: "Formem l'equip que neteja els vostres espais.", es: "Formamos al equipo que limpia vuestros espacios." },
  intro: {
    ca: "No ens quedem en el diagnòstic i la proposta. Formem el personal de neteja, propi o extern, perquè apliqui els plans i els protocols amb criteri: al vostre centre, en el torn real i amb els vostres productes i equips.",
    es: "No nos quedamos en el diagnóstico y la propuesta. Formamos al personal de limpieza, propio o externo, para que aplique los planes y los protocolos con criterio: en vuestro centro, en el turno real y con vuestros productos y equipos.",
  },
  hero: { src: "/media/real/netgar-formacio-pissarra.jpg", width: 1200, height: 1800, position: "50% 40%", alt: { ca: "La directora de Netgar explicant procediments a la pissarra durant una sessió de formació", es: "La directora de Netgar explicando procedimientos en la pizarra durante una sesión de formación" } },
  heroVariant: "split",
  highlights: [
    { value: { ca: "Al vostre centre", es: "En vuestro centro" }, label: { ca: "Sessions pràctiques en el lloc i el torn reals.", es: "Sesiones prácticas en el lugar y el turno reales." } },
    { value: { ca: "Operaris", es: "Operarios" }, label: { ca: "Tècniques, codis de color i ús segur de productes i maquinària.", es: "Técnicas, códigos de color y uso seguro de productos y maquinaria." } },
    { value: { ca: "Supervisors", es: "Supervisores" }, label: { ca: "Formació específica per a responsables i encarregats.", es: "Formación específica para responsables y encargados." } },
    { value: { ca: "Registre", es: "Registro" }, label: { ca: "Avaluació final, certificat d'assistència i registre de formació.", es: "Evaluación final, certificado de asistencia y registro de formación." } },
  ],
  featureA: {
    kicker: { ca: "Per què formar", es: "Por qué formar" },
    title: { ca: "Cap pla funciona si l'equip no el domina.", es: "Ningún plan funciona si el equipo no lo domina." },
    text: {
      ca: "Un bon pla de neteja sobre el paper no serveix si qui l'executa no sap per què cada pas és important. Formem persones, no només documents, perquè la qualitat es mantingui quan nosaltres no hi som.",
      es: "Un buen plan de limpieza sobre el papel no sirve si quien lo ejecuta no sabe por qué cada paso es importante. Formamos personas, no solo documentos, para que la calidad se mantenga cuando nosotros no estamos.",
    },
    items: [
      { title: { ca: "Diagnòstic previ", es: "Diagnóstico previo" }, text: { ca: "Partim del que hem vist a l'auditoria: on falla la neteja i per què.", es: "Partimos de lo que hemos visto en la auditoría: dónde falla la limpieza y por qué." } },
      { title: { ca: "Pràctica abans que teoria", es: "Práctica antes que teoría" }, text: { ca: "Demostracions a l'espai real, amb els productes i la maquinària que l'equip farà servir.", es: "Demostraciones en el espacio real, con los productos y la maquinaria que el equipo usará." } },
      { title: { ca: "Seguiment després de la formació", es: "Seguimiento después de la formación" }, text: { ca: "Comprovem que el que s'ha après s'aplica i reforcem els punts que ho necessiten.", es: "Comprobamos que lo aprendido se aplica y reforzamos los puntos que lo necesitan." } },
    ],
  },
  scope: {
    kicker: { ca: "Què treballem", es: "Qué trabajamos" },
    title: { ca: "Continguts adaptats a cada espai i a cada equip.", es: "Contenidos adaptados a cada espacio y a cada equipo." },
    items: [
      { title: { ca: "Tècniques de neteja", es: "Técnicas de limpieza" }, text: { ca: "Ordre de treball, mètodes per superfície i errors habituals.", es: "Orden de trabajo, métodos por superficie y errores habituales." } },
      { title: { ca: "Codis de color i zonificació", es: "Códigos de color y zonificación" }, text: { ca: "Material per zones per evitar contaminacions creuades.", es: "Material por zonas para evitar contaminaciones cruzadas." } },
      { title: { ca: "Productes i dosificació", es: "Productos y dosificación" }, text: { ca: "Ús segur, dilucions correctes i lectura de fitxes de seguretat.", es: "Uso seguro, diluciones correctas y lectura de fichas de seguridad." } },
      { title: { ca: "Maquinària", es: "Maquinaria" }, text: { ca: "Funcionament, manteniment bàsic i ús segur dels equips.", es: "Funcionamiento, mantenimiento básico y uso seguro de los equipos." } },
      { title: { ca: "Protocols i registres", es: "Protocolos y registros" }, text: { ca: "Com s'apliquen els procediments escrits i com s'omplen els registres.", es: "Cómo se aplican los procedimientos escritos y cómo se rellenan los registros." } },
      { title: { ca: "Supervisió", es: "Supervisión" }, text: { ca: "Per a encarregats: controls de qualitat, incidències i acompanyament de l'equip.", es: "Para encargados: controles de calidad, incidencias y acompañamiento del equipo." } },
    ],
  },
};

export const Route = createFileRoute("/formacio")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Formació en neteja professional per a equips | Netgar" },
      { name: "description", content: "Formem el personal de neteja, propi o extern, al vostre centre: tècniques, codis de color, productes, maquinària, protocols i supervisió." },
      { property: "og:title", content: "Formació en neteja professional | Netgar" },
      { property: "og:description", content: "Sessions pràctiques al vostre centre, amb avaluació, certificat i registre de formació." },
      { property: "og:url", content: "https://netgar.com/formacio" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/formacio" }],
  }),
  component: () => <ServicePage data={DATA} />,
});
