import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, type PageData } from "@/components/content-page";

const DATA: PageData = {
  eyebrow: { ca: "Netgar · Veterinari i farmacèutic", es: "Netgar · Veterinario y farmacéutico" },
  title: { ca: "La neteja que necessita cada part de la teva empresa.", es: "La limpieza que necesita cada parte de tu empresa." },
  intro: { ca: "Treballem al costat d’empreses exigents per convertir la neteja en una operació fiable, documentada i capaç de respondre.", es: "Trabajamos junto a empresas exigentes para convertir la limpieza en una operación fiable, documentada y capaz de responder." },
  sections: [
    { title: { ca: 'Veterinari i farmacèutic', es: 'Veterinario y farmacéutico' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Indústria alimentària', es: 'Industria alimentaria' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Gestió de finques', es: 'Gestión de fincas' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Indústria', es: 'Industria' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Neteja tècnica', es: 'Limpieza técnica' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } },
    { title: { ca: 'Tractaments específics', es: 'Tratamientos específicos' }, text: { ca: 'Definim protocols, responsables i evidències per anticipar incidències i complir cada requisit.', es: 'Definimos protocolos, responsables y evidencias para anticipar incidencias y cumplir cada requisito.' } }
  ],
  note: { ca: "Qualitat ISO 9001:2015 i gestió ambiental ISO 14001:2015 integrades en la manera de treballar.", es: "Calidad ISO 9001:2015 y gestión ambiental ISO 14001:2015 integradas en la forma de trabajar." }
};

export const Route = createFileRoute("/solucions")({
  staticData: { sitemap: true }, head: () => ({ meta: [{ title: "Solucions de neteja professional | Netgar" }, { name: "description", content: "Solucions per als sectors veterinari, farmacèutic, alimentari, finques i indústria." }, { property: "og:title", content: "Solucions de neteja professional | Netgar" }, { property: "og:description", content: "Solucions per als sectors veterinari, farmacèutic, alimentari, finques i indústria." }, { property: "og:url", content: "https://netgar-clean-control.lovable.app/solucions" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/solucions" }] }), component: () => <ContentPage data={DATA} /> });
