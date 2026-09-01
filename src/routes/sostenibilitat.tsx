import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, type PageData } from "@/components/content-page";

const DATA: PageData = {
  eyebrow: { ca: "Netgar · ISO 14001", es: "Netgar · ISO 14001" },
  title: { ca: "Menys impacte. La mateixa exigència.", es: "Menos impacto. La misma exigencia." },
  intro: { ca: "Treballem al costat d’empreses exigents per convertir la neteja en una operació fiable, documentada i capaç de respondre.", es: "Trabajamos junto a empresas exigentes para convertir la limpieza en una operación fiable, documentada y capaz de responder." },
  sections: [
    { title: { ca: 'ISO 14001', es: 'ISO 14001' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Productes i dosificació', es: 'Productos y dosificación' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Emissions i mobilitat', es: 'Emisiones y movilidad' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Residus i traçabilitat', es: 'Residuos y trazabilidad' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } }
  ],
  note: { ca: "Qualitat ISO 9001:2015 i gestió ambiental ISO 14001:2015 integrades en la manera de treballar.", es: "Calidad ISO 9001:2015 y gestión ambiental ISO 14001:2015 integradas en la forma de trabajar." }
};

export const Route = createFileRoute("/sostenibilitat")({ head: () => ({ meta: [{ title: "Sostenibilitat i ISO 14001 | Netgar" }, { name: "description", content: "Gestió ambiental certificada, reducció d’impactes i consum responsable en cada servei." }, { property: "og:title", content: "Sostenibilitat i ISO 14001 | Netgar" }, { property: "og:description", content: "Gestió ambiental certificada, reducció d’impactes i consum responsable en cada servei." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/sostenibilitat" }] }), component: () => <ContentPage data={DATA} expandable /> });
