import { createFileRoute } from "@tanstack/react-router";
import OscarInteractiveHome from "@/components/OscarInteractiveHome";
import { getContent } from "@/lib/content.functions";
import { seo } from "@/lib/seo";
import { getSiteOrigin } from "@/lib/site.functions";

function structuredData(siteOrigin: string) {
  const absolute = (path: string) => new URL(path, siteOrigin).toString();
  return {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Interactive Education",
      description:
        "Interactive Education is the home of Oscar's digital experiences and interactive projects. Every project is listed here with a brief summary and a Play button, starting with Oscar’s Trivia.",
      logo: absolute("/icon.png"),
    },
    {
      "@type": "WebSite",
      name: "Interactive Education",
      url: absolute("/"),
      description:
        "The main website for Interactive Education: every project listed in its own box with a brief summary and a Play button, starting with Oscar’s Trivia.",
      publisher: { "@type": "Organization", name: "Interactive Education" },
    },
    {
      "@type": "ItemList",
      name: "Interactive Education games",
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
            url: absolute("/bank-review"),
            description:
              "An independent review comparing three small listed UK banks — Secure Trust Bank, Metro Bank and Arbuthnot — on net interest margin, cost-to-income ratio, capital and returns, with a Secure Trust deep dive, recommendations and a what-if profitability tool.",
            isAccessibleForFree: true,
          },
        },
      ],
    },
  ],
  };
}

export const Route = createFileRoute("/")({
  head: (ctx) => ({
    meta: seo(ctx, {
      title: "Interactive Education — Project Centre: games and experiments",
      description:
        "Interactive Education is the home of Oscar's digital experiences and interactive projects. Every project has its own box — pick one and press play.",
      image: "/og-image.jpg",
      imageAlt: "Interactive Education — home of Oscar's digital experiences and interactive projects",
    }).meta,
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData(ctx.loaderData?.siteOrigin ?? "https://interactiveeducation.org")) }],
  }),
  loader: async () => {
    const [content, siteOrigin] = await Promise.all([getContent(), getSiteOrigin()]);
    return { content, siteOrigin };
  },
  component: HomePage,
});

function HomePage() {
  const { content } = Route.useLoaderData();
  return <OscarInteractiveHome content={content} />;
}
