import { createFileRoute } from "@tanstack/react-router";
import ContentEditor from "@/components/ContentEditor";
import { seo } from "@/lib/seo";

// Private owner editor: deliberately unlinked from every page and excluded from the sitemap.
export const Route = createFileRoute("/edit")({
  head: (ctx) => ({
    meta: [
      ...seo(ctx, { title: "Editor \u2014 Oscar\u2019s Trivia" }).meta,
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ContentEditor,
});
