import type { QuestionsResponse, Sport, SubmitAttemptRequest, SubmitAttemptResponse } from './types';

const DEFAULT_API_URL = 'http://localhost:3000';

function apiBaseUrl(): string {
  const env = (import.meta as any).env?.VITE_API_URL as string | undefined;
  return (env && env.trim().length > 0 ? env.trim() : DEFAULT_API_URL).replace(/\/$/, '');
}

async function parseJsonOrThrow(res: Response) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Expected JSON response but got: ${text.slice(0, 180)}...`);
  }
}

export async function fetchQuestions(sport: Sport, limit: number): Promise<QuestionsResponse> {
  const url = `${apiBaseUrl()}/api/questions?sport=${encodeURIComponent(sport)}&limit=${encodeURIComponent(
    String(limit),
  )}`;
  const res = await fetch(url);
  if (!res.ok) {
    const data = await parseJsonOrThrow(res);
    throw new Error(data?.error ?? `Failed to fetch questions (${res.status})`);
  }
  return (await parseJsonOrThrow(res)) as QuestionsResponse;
}

export async function submitAttempt(payload: SubmitAttemptRequest): Promise<SubmitAttemptResponse> {
  const url = `${apiBaseUrl()}/api/attempts`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await parseJsonOrThrow(res);
    throw new Error(data?.error ?? `Failed to submit attempt (${res.status})`);
  }
  return (await parseJsonOrThrow(res)) as SubmitAttemptResponse;
}
