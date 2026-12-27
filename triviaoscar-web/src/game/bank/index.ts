import { QUESTIONS as ORIGINAL } from "../questions";
import type { CategoryId, Question } from "../trivia";

/** Compact rows: [difficulty, question, correct answer, wrong, wrong, wrong, explanation]. */
const files = import.meta.glob<(string | number)[][]>("./*.json", { eager: true, import: "default" });

function hash(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36);
}

const extra: Question[] = Object.entries(files).flatMap(([path, rows]) => {
  const category = path.slice(2, -5) as CategoryId;
  return rows.map((row) => {
    const [difficulty, text, a, b, c, d, explanation] = row.map(String);
    return {
      id: `${category}-${hash(text)}`, category, difficulty: Number(difficulty),
      text, answers: [a, b, c, d], explanation,
    };
  });
});

export const QUESTIONS: Question[] = [...ORIGINAL, ...extra];
