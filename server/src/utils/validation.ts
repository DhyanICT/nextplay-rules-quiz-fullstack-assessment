import { z } from 'zod';

export const sportSchema = z.union([z.literal('football'), z.literal('baseball')]);

export const attemptAnswerSchema = z.object({
  questionId: z.string().min(1),
  selectedIndex: z.number().int().nonnegative(),
});

export const attemptRequestSchema = z.object({
  userId: z.string().min(1),
  sport: sportSchema,
  answers: z.array(attemptAnswerSchema).min(1),
});
