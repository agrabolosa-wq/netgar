import { createFileRoute } from "@tanstack/react-router";
import { SpecializedPage, type SpecializedPageData } from "@/components/specialized-page";
import image from "@/assets/netgar-method-continuity.jpg";

const DATA: SpecializedPageData = {
  kicker: { ca: "Serveis tècnics · Espais confinats", es: "Servicios técnicos · Espacios confinados" },
  title: { ca: "Espais confinats: entrar, netejar i sortir amb seguretat.", es: "Espacios confinados: entrar, limpiar y salir con seguridad." },
  intro: { ca: "Dipòsits, sitges, fosses, arquetes i conduccions netejades amb permís d'entrada, mesurament atmosfèric i vigilància permanent des de l'exterior.", es: "Depósitos, silos, fosos, arquetas y conducciones limpiados con permiso de entrada, medición atmosférica y vigilancia permanente desde el exterior." },
  image,
  imageAlt: { ca: "Intervenció tècnica de neteja en un espai confinat industrial", es: "Intervención técnica de limpieza en un espacio confinado industrial" },
  highlights: [
    { value: { ca: "Permís d'entrada", es: "Permiso de entrada" }, label: { ca: "Cap accés sense autorització escrita i procediment validat.", es: "Ningún acceso sin autorización escrita y procedimiento validado." } },
    { value: { ca: "Mesurament", es: "Medición" }, label: { ca: "Control d'oxigen, gasos inflamables i tòxics abans i durant el treball.", es: "Control de oxígeno, gases inflamables y tóxicos antes y durante el trabajo." } },
    { value: { ca: "Recurs preventiu", es: "Recurso preventivo" }, label: { ca: "Vigilant exterior i pla de rescat definit per a cada intervenció.", es: "Vigilante exterior y plan de rescate definido para cada intervención." } },
    { value: { ca: "Residus", es: "Residuos" }, label: { ca: "Extracció i lliurament a gestor autoritzat amb documentació.", es: "Extracción y entrega a gestor autorizado con documentación." } },
  ],
  includes: [
    { title: { ca: "Dipòsits i cisternes", es: "Depósitos y cisternas" }, text: { ca: "Buidatge, neteja interior, desinfecció i assecat abans de tornar a servei.", es: "Vaciado, limpieza interior, desinfección y secado antes de volver a servicio." } },
    { title: { ca: "Sitges i tremuges", es: "Silos y tolvas" }, text: { ca: "Retirada de crostes i material adherit amb mitjans mecànics i hidropressió.", es: "Retirada de costras y material adherido con medios mecánicos e hidropresión." } },
    { title: { ca: "Fosses i arquetes", es: "Fosos y arquetas" }, text: { ca: "Neteja de fosses de bombeig, separadors de greixos i arquetes de planta.", es: "Limpieza de fosos de bombeo, separadores de grasas y arquetas de planta." } },
    { title: { ca: "Conduccions i galeries", es: "Conducciones y galerías" }, text: { ca: "Accés a canalitzacions, túnels de servei i galeries tècniques.", es: "Acceso a canalizaciones, túneles de servicio y galerías técnicas." } },
    { title: { ca: "Ventilació forçada", es: "Ventilación forzada" }, text: { ca: "Extracció i aportació d'aire per mantenir una atmosfera respirable.", es: "Extracción y aportación de aire para mantener una atmósfera respirable." } },
    { title: { ca: "Acta d'intervenció", es: "Acta de intervención" }, text: { ca: "Registre de mesuraments, personal, horaris i estat final de l'espai.", es: "Registro de mediciones, personal, horarios y estado final del espacio." } },
  ],
  process: [
    { title: { ca: "Identificació del risc", es: "Identificación del riesgo" }, text: { ca: "Classifiquem l'espai, els productes que ha contingut i els riscos associats.", es: "Clasificamos el espacio, los productos que ha contenido y los riesgos asociados." } },
    { title: { ca: "Procediment i permisos", es: "Procedimiento y permisos" }, text: { ca: "Preparem permís d'entrada, bloqueig d'energies i coordinació amb la teva planta.", es: "Preparamos permiso de entrada, bloqueo de energías y coordinación con tu planta." } },
    { title: { ca: "Intervenció vigilada", es: "Intervención vigilada" }, text: { ca: "Equip amb arnès, línia de recuperació, detector portàtil i comunicació contínua.", es: "Equipo con arnés, línea de recuperación, detector portátil y comunicación continua." } },
    { title: { ca: "Tancament documentat", es: "Cierre documentado" }, text: { ca: "Verificació final, gestió de residus i lliurament de l'acta signada.", es: "Verificación final, gestión de residuos y entrega del acta firmada." } },
  ],
  note: { ca: "És un dels treballs amb més risc de la indústria: per això no improvisem cap pas.", es: "Es uno de los trabajos con más riesgo de la industria: por eso no improvisamos ningún paso." },
};

export const Route = createFileRoute("/serveis/espais-confinats")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja d'espais confinats: dipòsits i sitges | Netgar" },
      { name: "description", content: "Neteja tècnica d'espais confinats amb permís d'entrada, mesurament atmosfèric, vigilància exterior i gestió de residus." },
      { property: "og:title", content: "Neteja d'espais confinats | Netgar" },
      { property: "og:description", content: "Dipòsits, sitges, fosses i conduccions amb procediment escrit i acta d'intervenció." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/serveis/espais-confinats" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/serveis/espais-confinats" }],
  }),
  component: () => <SpecializedPage data={DATA} />,
});
