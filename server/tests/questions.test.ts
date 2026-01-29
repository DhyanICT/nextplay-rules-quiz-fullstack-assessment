import request from 'supertest';
import { createApp } from '../src/app';

describe('GET /api/questions', () => {
  const app = createApp();

  it('returns health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  it('returns football questions and hides answers', async () => {
    const res = await request(app).get('/api/questions?sport=football&limit=2');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.questions)).toBe(true);
    expect(res.body.questions).toHaveLength(2);

    const q = res.body.questions[0];
    expect(q).toHaveProperty('id');
    expect(q).toHaveProperty('prompt');
    expect(q).toHaveProperty('options');
    expect(q).not.toHaveProperty('answerIndex');
    expect(q).not.toHaveProperty('explanation');
  });

  it('rejects invalid sport', async () => {
    const res = await request(app).get('/api/questions?sport=soccer');
    expect(res.status).toBe(400);
  });
});
