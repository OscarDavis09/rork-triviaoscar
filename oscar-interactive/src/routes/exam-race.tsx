
import { createFileRoute } from "@tanstack/react-router";
import ExamRace from "@/components/ExamRace";
import { getExamRaceContent } from "@/lib/content.functions";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/exam-race")({
  head: (ctx) => ({
    meta: seo(ctx, {
      title: "Exam Race — GCSE and A-level revision game | Interactive Education",
      description:
        "Race against 19 simulated rivals in a timed GCSE or A-level quiz. Choose a subject, answer quickly and learn from explanations.",
      image: "/og-image.jpg",
      imageAlt: "Exam Race — GCSE and A-level revision game",
    }).meta,
  }),
  loader: async () => ({ content: await getExamRaceContent() }),
  component: ExamRacePage,
});

function ExamRacePage() {
  const { content } = Route.useLoaderData();
  return <ExamRace content={content} />;
}
