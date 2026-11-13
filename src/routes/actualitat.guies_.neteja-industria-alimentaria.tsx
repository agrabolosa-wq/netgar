import { createFileRoute } from "@tanstack/react-router";
import { ArticleView, articleHead } from "@/components/article-view";
import { guiaAlimentaria } from "@/content/articles/guia-alimentaria";

const URL = "https://netgar-clean-control.lovable.app/actualitat/guies/neteja-industria-alimentaria";

export const Route = createFileRoute("/actualitat/guies_/neteja-industria-alimentaria")({
  staticData: { sitemap: true },
  head: () => articleHead(guiaAlimentaria, URL),
  component: () => <ArticleView data={guiaAlimentaria} />,
});
