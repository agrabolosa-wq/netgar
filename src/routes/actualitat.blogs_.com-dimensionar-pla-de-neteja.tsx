import { createFileRoute } from "@tanstack/react-router";
import { ArticleView, articleHead } from "@/components/article-view";
import { dimensionarPla } from "@/content/articles/dimensionar-pla";

const URL = "https://netgar-clean-control.lovable.app/actualitat/blogs/com-dimensionar-pla-de-neteja";

export const Route = createFileRoute("/actualitat/blogs_/com-dimensionar-pla-de-neteja")({
  staticData: { sitemap: true },
  head: () => articleHead(dimensionarPla, URL),
  component: () => <ArticleView data={dimensionarPla} />,
});
