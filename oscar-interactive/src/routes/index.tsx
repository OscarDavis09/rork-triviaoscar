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
        description: "Interactive Education brings together GCSE and A-level exam revision, full exam-paper practice and fun learning activities in one Study Hub.",
        logo: absolute("/icon.png"),
      },
      {
        "@type": "WebSite",
        name: "Interactive Education",
        url: absolute("/"),
        description: "The Study Hub for GCSE and A-level exam revision, full exam-paper practice and fun learning games.",
        publisher: { "@type": "Organization", name: "Interactive Education" },
      },
      {
        "@type": "ItemList",
        name: "Interactive Education Study Hub",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "VideoGame",
              name: "Oscar’s Trivia",
              url: "https://triviaoscar.rork.app/",
              description: "A free game-show trivia game in your browser, hosted by Oscar the owl.",
              gamePlatform: "Web browser",
              applicationCategory: "Game",
              isAccessibleForFree: true,
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "WebApplication",
              name: "Exam Race",
              url: absolute("/exam-race"),
              description: "A timed multiple-choice GCSE and A-level revision game with explanations and simulated rivals.",
              applicationCategory: "EducationalApplication",
              operatingSystem: "Any",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "WebApplication",
              name: "Exam Paper Practice",
              url: absolute("/exam-simulator"),
              description: "Original GCSE and A-level exam-board practice papers completed online with autosave and indicative feedback.",
              applicationCategory: "EducationalApplication",
              operatingSystem: "Any",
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
      title: "Study Hub — Exam Revision and Fun Learning | Interactive Education",
      description: "Explore the Interactive Education Study Hub for GCSE and A-level exam revision, full exam-paper practice and fun learning games.",
      image: "/og-image.jpg",
      imageAlt: "Interactive Education Study Hub — exam revision and fun learning",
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
