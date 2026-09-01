import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, type PageData } from "@/components/content-page";

const DATA: PageData = {
  eyebrow: { ca: "Netgar · Auditories sense improvisació", es: "Netgar · Auditorías sin improvisación" },
  title: { ca: "Idees per prevenir abans de corregir.", es: "Ideas para prevenir antes de corregir." },
  intro: { ca: "Treballem al costat d’empreses exigents per convertir la neteja en una operació fiable, documentada i capaç de respondre.", es: "Trabajamos junto a empresas exigentes para convertir la limpieza en una operación fiable, documentada y capaz de responder." },
  sections: [
    { title: { ca: 'Auditories sense improvisació', es: 'Auditorías sin improvisación' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Traçabilitat del servei', es: 'Trazabilidad del servicio' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Prevenció i seguretat', es: 'Prevención y seguridad' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } }
  ],
  note: { ca: "Qualitat ISO 9001:2015 i gestió ambiental ISO 14001:2015 integrades en la manera de treballar.", es: "Calidad ISO 9001:2015 y gestión ambiental ISO 14001:2015 integradas en la forma de trabajar." }
};

export const Route = createFileRoute("/actualitat")({ head: () => ({ meta: [{ title: "Actualitat | Netgar" }, { name: "description", content: "Coneixement pràctic sobre higiene, normativa, qualitat i gestió ambiental." }, { property: "og:title", content: "Actualitat | Netgar" }, { property: "og:description", content: "Coneixement pràctic sobre higiene, normativa, qualitat i gestió ambiental." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/actualitat" }] }), component: () => <ContentPage data={DATA} /> });
