import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

export const Route = createFileRoute("/privacitat")({
  staticData: { sitemap: true }, head:()=>({meta:[{title:"Política de privacitat | Netgar"},{name:"description",content:"Informació completa sobre el tractament de dades personals, drets i garanties a Netgar."},{property:"og:title",content:"Política de privacitat | Netgar"},{property:"og:description",content:"Tractament de dades personals, drets i garanties a Netgar."},{property:"og:url",content:"https://netgar-clean-control.lovable.app/privacitat"},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary"}],links:[{rel:"canonical",href:"https://netgar-clean-control.lovable.app/privacitat"}]}), component: Page });
function Page(){return <LegalPage kind="privacy"/>}