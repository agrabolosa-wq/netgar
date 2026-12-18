import { createFileRoute } from "@tanstack/react-router";
import { ArticleView, articleHead } from "@/components/article-view";
import { trentaAnys } from "@/content/articles/trenta-anys";

const URL = "https://netgar.com/actualitat/blogs/netgar-30-anys";

export const Route = createFileRoute("/actualitat/blogs_/netgar-30-anys")({
  staticData: { sitemap: true },
  head: () => articleHead(trentaAnys, URL),
  component: () => <ArticleView data={trentaAnys} />,
});
