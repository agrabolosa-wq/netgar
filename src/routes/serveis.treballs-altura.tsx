import { createFileRoute } from "@tanstack/react-router";
import { SpecializedPage, type SpecializedPageData } from "@/components/specialized-page";
import image from "@/assets/home-technical-clean.jpg";

const DATA: SpecializedPageData = {
  kicker: { ca: "Serveis tècnics · Serveis d'altura", es: "Servicios técnicos · Servicios de alturas" },
  title: { ca: "Arribem on no arriba una escala.", es: "Llegamos donde no llega una escalera." },
  intro: { ca: "Neteja de façanes, vidres, sostres tècnics i estructures elevades amb tècniques verticals, plataformes i personal certificat en treballs en altura.", es: "Limpieza de fachadas, cristales, techos técnicos y estructuras elevadas con técnicas verticales, plataformas y personal certificado en trabajos en altura." },
  image,
  imageAlt: { ca: "Neteja tècnica en altura d'una estructura elevada", es: "Limpieza técnica en altura de una estructura elevada" },
  highlights: [
    { value: { ca: "Certificats", es: "Certificados" }, label: { ca: "Tècnics amb formació específica en treballs verticals i EPIs anticaigudes.", es: "Técnicos con formación específica en trabajos verticales y EPIs anticaídas." } },
    { value: { ca: "Pla de treball", es: "Plan de trabajo" }, label: { ca: "Avaluació de riscos i permisos abans de cada intervenció.", es: "Evaluación de riesgos y permisos antes de cada intervención." } },
    { value: { ca: "Sense bastides", es: "Sin andamios" }, label: { ca: "Tècniques de corda i perxes que redueixen cost i temps d'obra.", es: "Técnicas de cuerda y pértigas que reducen coste y tiempo de obra." } },
    { value: { ca: "Activitat oberta", es: "Actividad abierta" }, label: { ca: "Balisatge i planificació per continuar treballant a sota amb seguretat.", es: "Balizado y planificación para seguir trabajando debajo con seguridad." } },
  ],
  includes: [
    { title: { ca: "Façanes i tancaments", es: "Fachadas y cerramientos" }, text: { ca: "Neteja de panell, obra vista, composites i retirada de grafits o floridura.", es: "Limpieza de panel, obra vista, composites y retirada de grafitis o moho." } },
    { title: { ca: "Vidres i murs cortina", es: "Cristales y muros cortina" }, text: { ca: "Vidre exterior a qualsevol alçada amb aigua osmotitzada i acabat sense marques.", es: "Cristal exterior a cualquier altura con agua osmotizada y acabado sin marcas." } },
    { title: { ca: "Estructures i encavallades", es: "Estructuras y cerchas" }, text: { ca: "Desempolsat de bigues, conduccions i lluminàries en naus de gran alçada.", es: "Desempolvado de vigas, conducciones y luminarias en naves de gran altura." } },
    { title: { ca: "Cobertes i lluernaris", es: "Cubiertas y lucernarios" }, text: { ca: "Neteja de cobertes, claraboies i canals amb repartiment de càrregues i línia de vida.", es: "Limpieza de cubiertas, claraboyas y canales con reparto de cargas y línea de vida." } },
    { title: { ca: "Sitges i dipòsits elevats", es: "Silos y depósitos elevados" }, text: { ca: "Intervencions puntuals en elements industrials de difícil accés.", es: "Intervenciones puntuales en elementos industriales de difícil acceso." } },
    { title: { ca: "Informe tècnic", es: "Informe técnico" }, text: { ca: "Documentem estat, incidències detectades i recomanacions de manteniment.", es: "Documentamos estado, incidencias detectadas y recomendaciones de mantenimiento." } },
  ],
  process: [
    { title: { ca: "Visita i mesurament", es: "Visita y medición" }, text: { ca: "Analitzem alçada, accessos, ancoratges existents i entorn de treball.", es: "Analizamos altura, accesos, anclajes existentes y entorno de trabajo." } },
    { title: { ca: "Avaluació de riscos", es: "Evaluación de riesgos" }, text: { ca: "Redactem el pla de seguretat i coordinem l'activitat amb la teva prevenció.", es: "Redactamos el plan de seguridad y coordinamos la actividad con tu prevención." } },
    { title: { ca: "Execució", es: "Ejecución" }, text: { ca: "Equip mínim de dos tècnics, senyalització de la zona i supervisió permanent.", es: "Equipo mínimo de dos técnicos, señalización de la zona y supervisión permanente." } },
    { title: { ca: "Tancament i lliurament", es: "Cierre y entrega" }, text: { ca: "Revisió conjunta del resultat, informe fotogràfic i calendari de repetició.", es: "Revisión conjunta del resultado, informe fotográfico y calendario de repetición." } },
  ],
  note: { ca: "Sense seguretat no hi ha servei: tota intervenció en altura comença amb un pla escrit.", es: "Sin seguridad no hay servicio: toda intervención en altura empieza con un plan escrito." },
};

export const Route = createFileRoute("/serveis/treballs-altura")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Neteja en altura: façanes, vidres i estructures | Netgar" },
      { name: "description", content: "Serveis de neteja en altura amb tècnics certificats: façanes, murs cortina, cobertes, encavallades i estructures industrials." },
      { property: "og:title", content: "Serveis de neteja en altura | Netgar" },
      { property: "og:description", content: "Tècniques verticals i plataformes amb pla de seguretat i informe tècnic." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/serveis/treballs-altura" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/serveis/treballs-altura" }],
  }),
  component: () => <SpecializedPage data={DATA} />,
});
