import { createFileRoute, notFound } from "@tanstack/react-router";
import { OfertaDetailPage } from "@/components/treballa-amb-nosaltres-page";
import { getActiveOffer } from "@/lib/job-offers.functions";

export const Route = createFileRoute("/contacta/treballa-amb-nosaltres_/$id")({
  staticData: { sitemap: false },
  loader: async ({ params }) => {
    const offer = await getActiveOffer({ data: { slug: params.id } });
    if (!offer) throw notFound();
    return { offer };
  },
  head: ({ loaderData, params }) => {
    const title = loaderData ? `${loaderData.offer.title.ca} | Treballa amb Netgar` : "Oferta de feina | Netgar";
    const description = loaderData?.offer.text.ca.slice(0, 160) || "Oferta de feina a Netgar, neteja professional a Olot, Girona.";
    const url = `https://netgar-clean-control.lovable.app/contacta/treballa-amb-nosaltres/${params.id}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: OfertaRoute,
});

function OfertaRoute() {
  const { offer } = Route.useLoaderData();
  return <OfertaDetailPage offer={offer} />;
}
