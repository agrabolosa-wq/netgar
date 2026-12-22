import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, type ServicePageData } from "@/components/service-page";
const image = "https://images.pexels.com/photos/7598915/pexels-photo-7598915.jpeg?auto=compress&cs=tinysrgb&w=1600";

const DATA: ServicePageData = {
  kicker: { ca: "Servei complementari · Espais confinats", es: "Servicio complementario · Espacios confinados" },
  title: { ca: "Espais confinats: entrar, netejar i sortir amb seguretat.", es: "Espacios confinados: entrar, limpiar y salir con seguridad." },
  intro: {
    ca: "Dipòsits, sitges, fosses, arquetes i galeries netejats amb permís d'entrada, mesurament de l'atmosfera i vigilància permanent des de l'exterior. És un dels treballs amb més risc de la indústria, i per això no improvisem cap pas.",
    es: "Depósitos, silos, fosos, arquetas y galerías limpiados con permiso de entrada, medición de la atmósfera y vigilancia permanente desde el exterior. Es uno de los trabajos con más riesgo de la industria, y por eso no improvisamos ningún paso.",
  },
  hero: { src: image, width: 1600, height: 1067, alt: { ca: "Dipòsits d'acer inoxidable nets i brillants en una sala industrial lluminosa", es: "Depósitos de acero inoxidable limpios y brillantes en una sala industrial luminosa" } },
  highlights: [
    { value: { ca: "Permís d'entrada", es: "Permiso de entrada" }, label: { ca: "Cap accés sense autorització escrita i procediment validat.", es: "Ningún acceso sin autorización escrita y procedimiento validado." } },
    { value: { ca: "Mesurament", es: "Medición" }, label: { ca: "Oxigen, gasos inflamables i tòxics abans i durant el treball.", es: "Oxígeno, gases inflamables y tóxicos antes y durante el trabajo." } },
    { value: { ca: "Recurs preventiu", es: "Recurso preventivo" }, label: { ca: "Vigilant a l'exterior i pla de rescat per a cada intervenció.", es: "Vigilante en el exterior y plan de rescate para cada intervención." } },
    { value: { ca: "Residus", es: "Residuos" }, label: { ca: "Extracció i lliurament a gestor autoritzat amb documentació.", es: "Extracción y entrega a gestor autorizado con documentación." } },
  ],
  featureA: {
    kicker: { ca: "Abans d'entrar", es: "Antes de entrar" },
    title: { ca: "La seguretat es prepara fora.", es: "La seguridad se prepara fuera." },
    text: { ca: "La major part de la feina es fa abans d'obrir la tapa: identificar què ha contingut l'espai, aïllar-lo i comprovar que l'aire és respirable.", es: "La mayor parte del trabajo se hace antes de abrir la tapa: identificar qué ha contenido el espacio, aislarlo y comprobar que el aire es respirable." },
    photo: { src: "https://images.pexels.com/photos/5532836/pexels-photo-5532836.jpeg?auto=compress&cs=tinysrgb&w=1600", width: 1067, height: 1600, alt: { ca: "Dipòsit d'acer inoxidable net amb l'escala d'accés a la boca superior", es: "Depósito de acero inoxidable limpio con la escalera de acceso a la boca superior" } },
    items: [
      { title: { ca: "Identificació del risc", es: "Identificación del riesgo" }, text: { ca: "Classifiquem l'espai, els productes que ha contingut i els riscos associats.", es: "Clasificamos el espacio, los productos que ha contenido y los riesgos asociados." } },
      { title: { ca: "Bloqueig d'energies", es: "Bloqueo de energías" }, text: { ca: "Aïllament de conduccions, agitadors i alimentacions, acordat amb el teu manteniment.", es: "Aislamiento de conducciones, agitadores y alimentaciones, acordado con tu mantenimiento." } },
      { title: { ca: "Ventilació forçada", es: "Ventilación forzada" }, text: { ca: "Extracció i aportació d'aire per mantenir una atmosfera respirable.", es: "Extracción y aportación de aire para mantener una atmósfera respirable." } },
    ],
  },
  featureB: {
    kicker: { ca: "Durant la intervenció", es: "Durante la intervención" },
    title: { ca: "Ningú entra sol, ningú queda sense vigilància.", es: "Nadie entra solo, nadie queda sin vigilancia." },
    text: { ca: "Mentre un operari treballa a dins, un altre el vigila des de fora amb comunicació contínua i el material de rescat preparat.", es: "Mientras un operario trabaja dentro, otro lo vigila desde fuera con comunicación continua y el material de rescate preparado." },
    photo: { src: "https://images.pexels.com/photos/25858432/pexels-photo-25858432.jpeg?auto=compress&cs=tinysrgb&w=1600", width: 1067, height: 1600, alt: { ca: "Dipòsit d'acer inoxidable amb la boca d'home tancada després de la neteja", es: "Depósito de acero inoxidable con la boca de hombre cerrada tras la limpieza" } },
    items: [
      { title: { ca: "Detector portàtil", es: "Detector portátil" }, text: { ca: "Mesurament continu durant tota la intervenció, no només a l'inici.", es: "Medición continua durante toda la intervención, no solo al inicio." } },
      { title: { ca: "Arnès i línia de recuperació", es: "Arnés y línea de recuperación" }, text: { ca: "Per poder treure l'operari sense que ningú més hagi d'entrar.", es: "Para poder sacar al operario sin que nadie más tenga que entrar." } },
      { title: { ca: "Coordinació d'activitats (CAE)", es: "Coordinación de actividades (CAE)" }, text: { ca: "Documentació, permisos i riscos compartits amb la teva planta abans de començar.", es: "Documentación, permisos y riesgos compartidos con tu planta antes de empezar." } },
    ],
  },
  cards: [
    { title: { ca: "Personal format", es: "Personal formado" }, text: { ca: "L'equip té formació específica en espais confinats, ús de detectors i rescat, i treballa sempre amb un recurs preventiu.", es: "El equipo tiene formación específica en espacios confinados, uso de detectores y rescate, y trabaja siempre con un recurso preventivo." } },
    { title: { ca: "Acta d'intervenció", es: "Acta de intervención" }, text: { ca: "Lliurem un registre de mesuraments, personal, horaris i estat final de l'espai, signat i preparat per al teu sistema de prevenció.", es: "Entregamos un registro de mediciones, personal, horarios y estado final del espacio, firmado y preparado para tu sistema de prevención." } },
  ],
  scope: {
    kicker: { ca: "Què netegem", es: "Qué limpiamos" },
    title: { ca: "Espais on una errada no és una opció.", es: "Espacios donde un error no es una opción." },
    items: [
      { title: { ca: "Dipòsits i cisternes", es: "Depósitos y cisternas" }, text: { ca: "Buidatge, neteja interior, desinfecció i assecat abans de tornar a servei.", es: "Vaciado, limpieza interior, desinfección y secado antes de volver a servicio." } },
      { title: { ca: "Sitges i tremuges", es: "Silos y tolvas" }, text: { ca: "Retirada de crostes i material adherit amb mitjans mecànics i hidropressió.", es: "Retirada de costras y material adherido con medios mecánicos e hidropresión." } },
      { title: { ca: "Fosses i arquetes", es: "Fosos y arquetas" }, text: { ca: "Fosses de bombeig, separadors de greixos i arquetes de planta.", es: "Fosos de bombeo, separadores de grasas y arquetas de planta." } },
      { title: { ca: "Conduccions i galeries", es: "Conducciones y galerías" }, text: { ca: "Canalitzacions, túnels de servei i galeries tècniques.", es: "Canalizaciones, túneles de servicio y galerías técnicas." } },
      { title: { ca: "Residus", es: "Residuos" }, text: { ca: "Extracció i lliurament a gestor autoritzat.", es: "Extracción y entrega a gestor autorizado." } },
      { title: { ca: "Documentació", es: "Documentación" }, text: { ca: "Permís, mesuraments i acta final signada.", es: "Permiso, mediciones y acta final firmada." } },
    ],
  },
};

export const Route = createFileRoute("/serveis/espais-confinats")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja d'espais confinats: dipòsits i sitges | Netgar" },
      { name: "description", content: "Neteja tècnica d'espais confinats amb permís d'entrada, mesurament atmosfèric, vigilància exterior i gestió de residus." },
      { property: "og:title", content: "Neteja d'espais confinats | Netgar" },
      { property: "og:description", content: "Dipòsits, sitges, fosses i conduccions amb procediment escrit i acta d'intervenció." },
      { property: "og:url", content: "https://netgar.com/serveis/espais-confinats" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar.com/serveis/espais-confinats" }],
  }),
  component: () => <ServicePage data={DATA} />,
});
