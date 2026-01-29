import React, { useMemo, useState } from 'react';
import type { AttemptAnswer, Question, Sport, SubmitAttemptResponse } from './types';
import { fetchQuestions, submitAttempt } from './api';

type Phase = 'setup' | 'quiz' | 'results';

export function App() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [sport, setSport] = useState<Sport>('football');
  const [limit, setLimit] = useState<number>(3);
  const [userId, setUserId] = useState<string>('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmitAttemptResponse | null>(null);

  const current = questions[index];
  const progress = useMemo(() => {
    if (questions.length === 0) return 0;
    return Math.round(((index + 1) / questions.length) * 100);
  }, [index, questions.length]);

  async function startQuiz() {
    setError(null);
    setLoading(true);
    try {
      const data = await fetchQuestions(sport, limit);
      setQuestions(data.questions);
      setIndex(0);
      setAnswers({});
      setResult(null);
      setPhase('quiz');
    } catch (e: any) {
      setError(e?.message ?? 'Failed to start quiz');
    } finally {
      setLoading(false);
    }
  }

  function setAnswerForCurrent(selectedIndex: number) {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: selectedIndex }));
  }

  async function finishQuiz() {
    setError(null);
    setLoading(true);
    try {
      const payloadAnswers: AttemptAnswer[] = questions
        .filter((q) => answers[q.id] !== undefined)
        .map((q) => ({ questionId: q.id, selectedIndex: answers[q.id] }));

      const payloadUser = (userId || 'guest').trim();
      const res = await submitAttempt({ userId: payloadUser, sport, answers: payloadAnswers });
      setResult(res);
      setPhase('results');
    } catch (e: any) {
      setError(e?.message ?? 'Failed to submit answers');
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setPhase('setup');
    setQuestions([]);
    setIndex(0);
    setAnswers({});
    setResult(null);
    setError(null);
  }

  return (
    <div className="page">
      <header className="header">
        <div>
          <div className="title">Next Play — Rules Quiz</div>
          <div className="subtitle">Interactive mini assessment (web + API)</div>
        </div>
        <span className="subtitle">Built by Dhyan Patel</span>
      </header>

      <main className="card">
        {error && (
          <div className="alert">
            <strong>Oops:</strong> {error}
          </div>
        )}

        {phase === 'setup' && (
          <section>
            <h2>Start a quiz</h2>
            <p className="muted">
              Pick a sport, set the number of questions, and try answering. When you submit, the API returns your score and an
              explanation for each question.
            </p>

            <div className="formRow">
              <label>
                Display name (optional)
                <input value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="e.g., Dhyan" disabled={loading} />
              </label>
            </div>

            <div className="formGrid">
              <label>
                Sport
                <select value={sport} onChange={(e) => setSport(e.target.value as Sport)} disabled={loading}>
                  <option value="football">Football</option>
                  <option value="baseball">Baseball</option>
                </select>
              </label>

              <label>
                Questions
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={limit}
                  onChange={(e) => setLimit(Math.max(1, Math.min(10, Number(e.target.value) || 1)))}
                  disabled={loading}
                />
              </label>
            </div>

            <div className="actions">
              <button className="primary" onClick={startQuiz} disabled={loading}>
                {loading ? 'Loading…' : 'Start quiz'}
              </button>
            </div>

            <p className="muted small">
              Tip: Start the API first: <code>cd server &amp;&amp; npm run dev</code>. Then run the web client: <code>cd web &amp;&amp; npm
              run dev</code>.
            </p>
          </section>
        )}

        {phase === 'quiz' && current && (
          <section>
            <div className="progressRow">
              <div className="pill">
                {sport.toUpperCase()} • Question {index + 1} / {questions.length}
              </div>
              <div className="meter" aria-label="progress">
                <div className="meterFill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <h2 className="question">{current.prompt}</h2>

            <div className="options">
              {current.options.map((opt, i) => {
                const selected = answers[current.id] === i;
                return (
                  <button
                    key={i}
                    className={selected ? 'option selected' : 'option'}
                    onClick={() => setAnswerForCurrent(i)}
                    disabled={loading}
                  >
                    <span className="optionIndex">{String.fromCharCode(65 + i)}</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="actions">
              <button onClick={() => setIndex((v) => Math.max(0, v - 1))} disabled={loading || index === 0}>
                Back
              </button>

              {index < questions.length - 1 ? (
                <button
                  className="primary"
                  onClick={() => setIndex((v) => Math.min(questions.length - 1, v + 1))}
                  disabled={loading || answers[current.id] === undefined}
                >
                  Next
                </button>
              ) : (
                <button className="primary" onClick={finishQuiz} disabled={loading || answers[current.id] === undefined}>
                  {loading ? 'Submitting…' : 'Submit answers'}
                </button>
              )}
            </div>

            <p className="muted small">You can’t submit until you select an option for the current question.</p>
          </section>
        )}

        {phase === 'results' && result && (
          <section>
            <h2>Results</h2>
            <p className="muted">
              {result.userId} scored <strong>{result.score}</strong> out of <strong>{result.total}</strong>.
            </p>

            <div className="results">
              {result.results.map((r) => (
                <div key={r.questionId} className={r.isCorrect ? 'result correct' : 'result wrong'}>
                  <div className="resultTop">
                    <div className="resultPrompt">{r.prompt}</div>
                    <div className="badge">{r.isCorrect ? 'Correct' : 'Needs work'}</div>
                  </div>
                  <div className="resultBody">
                    <div>
                      <span className="muted">Your answer:</span> {r.selectedText}
                    </div>
                    <div>
                      <span className="muted">Correct answer:</span> {r.correctText}
                    </div>
                    <div className="explain">{r.explanation}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="actions">
              <button onClick={reset}>Start over</button>
            </div>
          </section>
        )}

        {phase === 'quiz' && !current && (
          <section>
            <h2>No questions found</h2>
            <p className="muted">Try a different sport or lower the number of questions.</p>
            <div className="actions">
              <button onClick={reset}>Back</button>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <span className="muted">
          API default: <code>http://localhost:3000</code> • Override with <code>VITE_API_URL</code>
        </span>
      </footer>
    </div>
  );
}
