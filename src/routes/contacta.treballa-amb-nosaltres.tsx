import { createFileRoute } from "@tanstack/react-router";
import { TreballaAmbNosaltresPage } from "@/components/treballa-amb-nosaltres-page";
import { listActiveOffers } from "@/lib/job-offers.functions";

export const Route = createFileRoute("/contacta/treballa-amb-nosaltres")({
  staticData: { sitemap: true },
  loader: async () => ({ offers: await listActiveOffers().catch(() => []) }),
  head: () => ({
    meta: [
      { title: "Treballa amb nosaltres | Netgar" },
      { name: "description", content: "Consulta les ofertes de feina obertes a Netgar o envia'ns la teva candidatura: neteja, serveis tècnics i consultoria a Olot i Girona." },
      { property: "og:title", content: "Treballa amb nosaltres | Netgar" },
      { property: "og:description", content: "Ofertes de feina obertes i candidatures espontànies a Netgar, empresa de neteja professional a Olot, Girona." },
      { property: "og:url", content: "https://netgar-clean-control.lovable.app/contacta/treballa-amb-nosaltres" }, { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://netgar-clean-control.lovable.app/contacta/treballa-amb-nosaltres" }],
  }),
  component: TreballaRoute,
});

function TreballaRoute() {
  const { offers } = Route.useLoaderData();
  return <TreballaAmbNosaltresPage offers={offers} />;
}
