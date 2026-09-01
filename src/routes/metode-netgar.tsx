import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, type PageData } from "@/components/content-page";

const DATA: PageData = {
  eyebrow: { ca: "Netgar · Analitzem", es: "Netgar · Analizamos" },
  title: { ca: "Cinc passos. Un servei sota control.", es: "Cinco pasos. Un servicio bajo control." },
  intro: { ca: "Treballem al costat d’empreses exigents per convertir la neteja en una operació fiable, documentada i capaç de respondre.", es: "Trabajamos junto a empresas exigentes para convertir la limpieza en una operación fiable, documentada y capaz de responder." },
  sections: [
    { title: { ca: 'Analitzem', es: 'Analizamos' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Planifiquem', es: 'Planificamos' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Executem', es: 'Ejecutamos' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Supervisem', es: 'Supervisamos' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Millorem', es: 'Mejoramos' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } }
  ],
  note: { ca: "Qualitat ISO 9001:2015 i gestió ambiental ISO 14001:2015 integrades en la manera de treballar.", es: "Calidad ISO 9001:2015 y gestión ambiental ISO 14001:2015 integradas en la forma de trabajar." }
};

export const Route = createFileRoute("/metode-netgar")({ head: () => ({ meta: [{ title: "Mètode Netgar | Neteja sota control" }, { name: "description", content: "Cinc passos per analitzar, planificar, executar, supervisar i millorar cada servei." }, { property: "og:title", content: "Mètode Netgar | Neteja sota control" }, { property: "og:description", content: "Cinc passos per analitzar, planificar, executar, supervisar i millorar cada servei." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/metode-netgar" }] }), component: () => <ContentPage data={DATA} /> });
