import { createFileRoute } from "@tanstack/react-router";
import ExamSimulator from "@/components/ExamSimulator";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/exam-simulator")({
  head: (ctx) => ({
    meta: seo(ctx, {
      title: "GCSE & A-level Exam Simulator | Interactive Education",
      description: "Create original GCSE and A-level practice papers by exam board and subject. Complete papers online, save your progress and review indicative feedback.",
      image: "/og-image.jpg",
      imageAlt: "Interactive Education Exam Simulator",
    }).meta,
  }),
  component: ExamSimulator,
});
