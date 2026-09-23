import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

export const Route = createFileRoute("/avis-legal")({
  staticData: { sitemap: true }, head:()=>({meta:[{title:"Avís legal | Netgar"},{name:"description",content:"Identificació del titular, condicions d’ús i responsabilitat del lloc web de Netgar."},{property:"og:title",content:"Avís legal | Netgar"},{property:"og:description",content:"Condicions legals d’ús del lloc web de Netgar."},{property:"og:url",content:"https://netgar-clean-control.lovable.app/avis-legal"},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary"}],links:[{rel:"canonical",href:"https://netgar-clean-control.lovable.app/avis-legal"}]}), component: Page });
function Page(){return <LegalPage kind="legal"/>}