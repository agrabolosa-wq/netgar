import { createFileRoute } from "@tanstack/react-router";
import { ArticleView, articleHead } from "@/components/article-view";
import { netejarDesinfectar } from "@/content/articles/netejar-desinfectar";

const URL = "https://netgar-clean-control.lovable.app/actualitat/blogs/netejar-desinfectar-esterilitzar";

export const Route = createFileRoute("/actualitat/blogs_/netejar-desinfectar-esterilitzar")({
  staticData: { sitemap: true },
  head: () => articleHead(netejarDesinfectar, URL),
  component: () => <ArticleView data={netejarDesinfectar} />,
});
