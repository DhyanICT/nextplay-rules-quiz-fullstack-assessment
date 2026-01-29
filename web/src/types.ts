export type Sport = 'football' | 'baseball';

export type Question = {
  id: string;
  sport: Sport;
  prompt: string;
  options: string[];
};

export type QuestionsResponse = {
  questions: Question[];
};

export type AttemptAnswer = {
  questionId: string;
  selectedIndex: number;
};

export type SubmitAttemptRequest = {
  userId: string;
  sport: Sport;
  answers: AttemptAnswer[];
};

export type AttemptResultItem = {
  questionId: string;
  prompt: string;
  selectedIndex: number;
  selectedText: string;
  correctIndex: number;
  correctText: string;
  isCorrect: boolean;
  explanation: string;
};

export type SubmitAttemptResponse = {
  userId: string;
  sport: Sport;
  total: number;
  score: number;
  results: AttemptResultItem[];
};
