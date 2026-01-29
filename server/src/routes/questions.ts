import { Router } from 'express';
import { QUESTIONS } from '../data/questions';
import { sportSchema } from '../utils/validation';

export const questionsRouter = Router();

/**
 * GET /api/questions?sport=football&limit=3
 * Returns questions WITHOUT correct answers (server keeps them private).
 */
questionsRouter.get('/', (req, res) => {
  const sportParam = req.query.sport;
  const limitParam = req.query.limit;

  const sport = sportParam ? sportSchema.safeParse(sportParam) : null;
  if (sportParam && !sport?.success) {
    return res.status(400).json({ error: 'Invalid sport. Use football or baseball.' });
  }

  const limit = typeof limitParam === 'string' ? parseInt(limitParam, 10) : undefined;
  if (limitParam && (Number.isNaN(limit) || (limit as number) <= 0)) {
    return res.status(400).json({ error: 'limit must be a positive integer' });
  }

  const filtered = QUESTIONS.filter(q => (sport?.success ? q.sport === sport.data : true));
  const sliced = typeof limit === 'number' ? filtered.slice(0, limit) : filtered;

  const publicQuestions = sliced.map(q => ({
    id: q.id,
    sport: q.sport,
    prompt: q.prompt,
    options: q.options,
  }));

  return res.json({ questions: publicQuestions });
});
