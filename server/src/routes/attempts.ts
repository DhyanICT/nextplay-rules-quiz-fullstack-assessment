import { Router } from 'express';
import { QUESTIONS } from '../data/questions';
import { attemptRequestSchema } from '../utils/validation';

export const attemptsRouter = Router();

/**
 * POST /api/attempts
 * Body:
 * {
 *   "userId": "dhyan",
 *   "sport": "football",
 *   "answers": [{"questionId":"fb-1","selectedIndex":1}]
 * }
 */
attemptsRouter.post('/', (req, res) => {
  const parsed = attemptRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'Invalid request body',
      details: parsed.error.flatten(),
    });
  }

  const { userId, sport, answers } = parsed.data;

  const questionsById = new Map(QUESTIONS.filter(q => q.sport === sport).map(q => [q.id, q]));
  let score = 0;

  // Return a UI-friendly response that includes the question prompt and answer text.
  const results = answers.map(a => {
    const q = questionsById.get(a.questionId);
    if (!q) {
      return {
        questionId: a.questionId,
        prompt: 'Unknown question',
        selectedIndex: a.selectedIndex,
        selectedText: null as string | null,
        correctIndex: null as number | null,
        correctText: null as string | null,
        isCorrect: false,
        explanation: null as string | null,
        error: 'Unknown questionId for the selected sport',
      };
    }

    const selectedText = q.options[a.selectedIndex] ?? null;
    const correctText = q.options[q.answerIndex] ?? null;
    const isCorrect = a.selectedIndex === q.answerIndex;
    if (isCorrect) score += 1;

    return {
      questionId: q.id,
      prompt: q.prompt,
      selectedIndex: a.selectedIndex,
      selectedText,
      correctIndex: q.answerIndex,
      correctText,
      isCorrect,
      explanation: q.explanation,
    };
  });

  const total = answers.length;
  const scorePercent = total === 0 ? 0 : Math.round((score / total) * 100);

  // In a real implementation, we'd persist attempts (e.g., RDS) and return an attemptId.
  return res.status(201).json({
    userId,
    sport,
    total,
    score,
    scorePercent,
    results,
  });
});
