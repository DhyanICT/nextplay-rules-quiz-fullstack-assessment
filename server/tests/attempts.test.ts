import request from 'supertest';
import { createApp } from '../src/app';

describe('POST /api/attempts', () => {
  const app = createApp();

  it('scores an attempt correctly', async () => {
    const res = await request(app)
      .post('/api/attempts')
      .send({
        userId: 'test-user',
        sport: 'football',
        answers: [
          { questionId: 'fb-1', selectedIndex: 1 }, // correct
          { questionId: 'fb-2', selectedIndex: 0 }, // wrong
        ],
      });

    expect(res.status).toBe(201);
    expect(res.body.total).toBe(2);
    expect(res.body.score).toBe(1);
    expect(res.body.scorePercent).toBe(50);
    expect(res.body.results).toHaveLength(2);
    expect(res.body.results[0].isCorrect).toBe(true);
    expect(res.body.results[1].isCorrect).toBe(false);
    expect(res.body.results[0].correctIndex).toBe(1);
    expect(res.body.results[0].prompt).toMatch(/touchdown/i);
  });

  it('rejects invalid body', async () => {
    const res = await request(app)
      .post('/api/attempts')
      .send({ foo: 'bar' });

    expect(res.status).toBe(400);
  });

  it('flags unknown questionId', async () => {
    const res = await request(app)
      .post('/api/attempts')
      .send({
        userId: 'test-user',
        sport: 'baseball',
        answers: [{ questionId: 'fb-1', selectedIndex: 1 }], // wrong sport
      });

    expect(res.status).toBe(201);
    expect(res.body.results[0]).toHaveProperty('error');
    expect(res.body.results[0].isCorrect).toBe(false);
  });
});
