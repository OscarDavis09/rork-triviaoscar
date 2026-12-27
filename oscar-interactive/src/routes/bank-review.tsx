import { createFileRoute } from "@tanstack/react-router";
import BankReview from "@/components/BankReview";
import { getContent } from "@/lib/content.functions";
import { seo } from "@/lib/seo";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Small banks, big questions: Secure Trust Bank, Metro Bank and Arbuthnot compared",
  description:
    "An independent review comparing three small listed UK banks on margin, costs, capital and returns, with a deep dive on Secure Trust Bank, recommendations and a what-if profitability tool.",
  author: { "@type": "Organization", name: "Interactive Education" },
  publisher: { "@type": "Organization", name: "Interactive Education" },
  datePublished: "2026-12-27",
  isAccessibleForFree: true,
};

export const Route = createFileRoute("/bank-review")({
  head: (ctx) => ({
    meta: seo(ctx, {
      title: "Small banks, big questions — Secure Trust, Metro and Arbuthnot compared | Interactive Education",
      description:
        "Three small listed UK banks compared on margin, costs, capital and returns: a Secure Trust Bank deep dive, Metro Bank's sale process, Arbuthnot's cost problem, a what-if tool and five recommendations.",
      image: "/og-image.jpg",
      imageAlt: "Interactive Education — Small banks, big questions",
      type: "article",
    }).meta,
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  loader: async () => ({ content: await getContent() }),
  component: BankReviewPage,
});

function BankReviewPage() {
  const { content } = Route.useLoaderData();
  return <BankReview content={content} />;
}
