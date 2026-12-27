import { createFileRoute } from "@tanstack/react-router";
import TriviaOscarGame from "@/components/TriviaOscarGame";
import { getContent } from "@/lib/content.functions";
import { seo } from "@/lib/seo";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "VideoGame",
  name: "Oscar’s Trivia",
  alternateName: "Oscar’s Trivia — game-show trivia",
  description:
    "A free game-show trivia game in your browser: four modes, 22 categories, 1,000+ questions with explanations, a 15-second countdown, speed and streak bonuses, badges and a daily challenge hosted by Oscar the owl.",
  genre: ["Trivia", "Quiz", "Game show"],
  gamePlatform: "Web browser",
  applicationCategory: "Game",
  operatingSystem: "Any (web browser)",
  inLanguage: "en",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@type": "Organization", name: "Oscar’s Trivia" },
};

export const Route = createFileRoute("/")({
  head: (ctx) => ({
    meta: seo(ctx, {
      title: "Oscar’s Trivia — game-show trivia",
      description:
        "A game-show trivia night in your browser: four modes, 22 categories, 15-second questions, streaks, badges and a daily challenge hosted by Oscar the owl.",
      image: "/og-image-oscars-trivia.jpg",
      imageAlt: "Oscar’s Trivia — game-show trivia hosted by Oscar the owl",
    }).meta,
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  loader: async () => ({ content: await getContent() }),
  component: TriviaPage,
});

function TriviaPage() {
  const { content } = Route.useLoaderData();
  return <TriviaOscarGame content={content} />;
}
