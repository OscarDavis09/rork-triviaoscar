import { createFileRoute } from "@tanstack/react-router";
import OscarInteractiveHome from "@/components/OscarInteractiveHome";
import { getContent } from "@/lib/content.functions";
import { seo } from "@/lib/seo";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Oscar Interactive",
      description:
        "Oscar Interactive is the home of Oscar's digital experiences and interactive projects. Every project is listed here with a brief summary and a Play button, starting with Oscar’s Trivia.",
      logo: "/icon.png",
    },
    {
      "@type": "WebSite",
      name: "Oscar Interactive",
      url: "https://oscarinteractive.com/",
      description:
        "The main website for Oscar Interactive: every project listed in its own box with a brief summary and a Play button, starting with Oscar’s Trivia.",
      publisher: { "@type": "Organization", name: "Oscar Interactive" },
    },
    {
      "@type": "ItemList",
      name: "Oscar Interactive games",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "VideoGame",
            name: "Oscar’s Trivia",
            url: "https://triviaoscar.rork.app/",
            description:
              "A free game-show trivia game in your browser: four modes, 22 categories, 1,000+ questions with explanations, a 15-second countdown, streaks, badges and a daily challenge hosted by Oscar the owl.",
            gamePlatform: "Web browser",
            applicationCategory: "Game",
            isAccessibleForFree: true,
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Article",
            name: "Small banks, big questions",
            url: "https://oscarinteractive.com/bank-review",
            description:
              "An independent review comparing three small listed UK banks — Secure Trust Bank, Metro Bank and Arbuthnot — on net interest margin, cost-to-income ratio, capital and returns, with a Secure Trust deep dive, recommendations and a what-if profitability tool.",
            isAccessibleForFree: true,
          },
        },
      ],
    },
  ],
};

export const Route = createFileRoute("/")({
  head: (ctx) => ({
    meta: seo(ctx, {
      title: "Oscar Interactive — Oscar's projects, games and experiments",
      description:
        "Oscar Interactive is the home of Oscar's digital experiences and interactive projects. Every project has its own box — pick one and press play.",
      image: "/og-image.jpg",
      imageAlt: "Oscar Interactive — home of Oscar's digital experiences and interactive projects",
    }).meta,
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  loader: async () => ({ content: await getContent() }),
  component: HomePage,
});

function HomePage() {
  const { content } = Route.useLoaderData();
  return <OscarInteractiveHome content={content} />;
}
