export interface ShuffledOptions<T> {
  /** Options in their randomized display order. */
  options: T[];
  /** Index of the correct option inside `options`. */
  correctIndex: number;
  /** Maps each display index back to its index in the original array. */
  originalIndices: number[];
}

/**
 * Fisher-Yates shuffle that keeps track of where the correct answer moved.
 * `selectedAnswer` can continue to be stored as an index into the original
 * options array, so grading and saved answers remain unchanged.
 */
export function shuffleOptions<T>(
  options: readonly T[],
  correctIndex: number,
  random: () => number = Math.random,
): ShuffledOptions<T> {
  const originalIndices = options.map((_, index) => index);
  for (let index = originalIndices.length - 1; index > 0; index--) {
    const swapWith = Math.floor(random() * (index + 1));
    [originalIndices[index], originalIndices[swapWith]] = [
      originalIndices[swapWith],
      originalIndices[index],
    ];
  }

  return {
    options: originalIndices.map((index) => options[index]),
    correctIndex: originalIndices.indexOf(correctIndex),
    originalIndices,
  };
}

/** Shuffle the options of every question in a lesson or placement bank. */
export function shuffleQuestionOptions<
  Q extends { options: readonly string[]; correct: number },
>(questions: readonly Q[], random: () => number = Math.random) {
  return questions.map((question) => ({
    question,
    ...shuffleOptions(question.options, question.correct, random),
  }));
}
