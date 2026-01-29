import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { questionsRouter } from './routes/questions';
import { attemptsRouter } from './routes/attempts';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '1mb' }));
  app.use(morgan('dev'));

  // Friendly root route (handy when someone opens http://localhost:3000 in a browser)
  app.get('/', (_req, res) => {
    res.json({
      service: 'nextplay-rules-quiz-api',
      endpoints: {
        health: '/api/health',
        questions: '/api/questions?sport=football&limit=3',
        attempts: '/api/attempts',
      },
    });
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'nextplay-rules-quiz-api' });
  });

  app.use('/api/questions', questionsRouter);
  app.use('/api/attempts', attemptsRouter);

  // Basic 404 handler
  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  // Basic error handler
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}
