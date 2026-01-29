export type Sport = 'football' | 'baseball';

export type Question = {
  id: string;
  sport: Sport;
  prompt: string;
  options: string[];
  /** Index of the correct answer in `options`. Kept server-side only. */
  answerIndex: number;
  explanation: string;
};

export type PublicQuestion = Omit<Question, 'answerIndex' | 'explanation'>;

export type AttemptAnswer = {
  questionId: string;
  selectedIndex: number;
};

export type AttemptRequest = {
  userId: string;
  sport: Sport;
  answers: AttemptAnswer[];
};
