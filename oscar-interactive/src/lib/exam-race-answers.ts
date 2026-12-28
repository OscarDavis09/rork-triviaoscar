export type MultipleChoiceQuestion<TAnswer extends string = string> = {
  answers: TAnswer[];
  correct: number;
};

export function shuffleQuestionAnswers<T extends MultipleChoiceQuestion>(
  question: T,
  random: () => number = Math.random,
): T {
  const order = question.answers.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.min(index, Math.max(0, Math.floor(random() * (index + 1))));
    [order[index], order[randomIndex]] = [order[randomIndex], order[index]];
  }

  return {
    ...question,
    answers: order.map((index) => question.answers[index]),
    correct: order.indexOf(question.correct),
  };
}
