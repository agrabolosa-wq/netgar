import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, type PageData } from "@/components/content-page";

const DATA: PageData = {
  eyebrow: { ca: "Empresa familiar", es: "Empresa familiar" },
  title: { ca: "Proximitat per respondre. Rigor per complir.", es: "Proximidad para responder. Rigor para cumplir." },
  intro: { ca: "Treballem al costat d’empreses exigents per convertir la neteja en una operació fiable, documentada i capaç de respondre.", es: "Trabajamos junto a empresas exigentes para convertir la limpieza en una operación fiable, documentada y capaz de responder." },
  sections: [
    { title: { ca: 'Empresa familiar', es: 'Empresa familiar' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Equip estable', es: 'Equipo estable' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Qualitat certificada', es: 'Calidad certificada' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Seguretat i PRL', es: 'Seguridad y PRL' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } }
  ],
  note: { ca: "Qualitat ISO 9001:2015 i gestió ambiental ISO 14001:2015 integrades en la manera de treballar.", es: "Calidad ISO 9001:2015 y gestión ambiental ISO 14001:2015 integradas en la forma de trabajar." }
};

export const Route = createFileRoute("/qui-som")({ head: () => ({ meta: [{ title: "Qui som | Netgar" }, { name: "description", content: "Empresa familiar de neteja professional a Olot amb equip estable, qualitat certificada i resposta àgil." }, { property: "og:title", content: "Qui som | Netgar" }, { property: "og:description", content: "Empresa familiar de neteja professional a Olot amb equip estable, qualitat certificada i resposta àgil." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/qui-som" }] }), component: () => <ContentPage data={DATA} /> });
