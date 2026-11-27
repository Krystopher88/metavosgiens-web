import { AQuoiCaSertTemplate } from "@/components/blog/templates/a-quoi-ca-sert";
import { OuLUtiliserTemplate } from "@/components/blog/templates/ou-l-utiliser";
import { ParOuCommencerTemplate } from "@/components/blog/templates/par-ou-commencer";
import type { Article } from "@/lib/blog/articles";

export function ArticleView({ article }: { article: Article }) {
  switch (article.template) {
    case "ou-l-utiliser":
      return <OuLUtiliserTemplate article={article} />;
    case "par-ou-commencer":
      return <ParOuCommencerTemplate article={article} />;
    default:
      return <AQuoiCaSertTemplate article={article} />;
  }
}