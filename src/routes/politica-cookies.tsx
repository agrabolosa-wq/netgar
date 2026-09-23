import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";

export const Route = createFileRoute("/politica-cookies")({
  staticData: { sitemap: true }, head:()=>({meta:[{title:"Política de cookies | Netgar"},{name:"description",content:"Informació sobre cookies, finalitats, consentiment i com configurar-les al lloc web de Netgar."},{property:"og:title",content:"Política de cookies | Netgar"},{property:"og:description",content:"Informació i configuració de cookies de Netgar."},{property:"og:url",content:"https://netgar-clean-control.lovable.app/politica-cookies"},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary"}],links:[{rel:"canonical",href:"https://netgar-clean-control.lovable.app/politica-cookies"}]}), component: Page });
function Page(){return <LegalPage kind="cookies"/>}