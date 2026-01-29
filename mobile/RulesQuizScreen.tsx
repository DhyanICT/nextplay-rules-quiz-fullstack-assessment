/**
 * Drop-in React Native screen example for the Rules Quiz.
 * Works best in an Expo project.
 *
 * Usage:
 * - Create a new Expo app: npx create-expo-app myapp
 * - Copy this file into your app (e.g., /src/RulesQuizScreen.tsx)
 * - Render <RulesQuizScreen /> from App.tsx
 * - Ensure your API is running: cd server && npm run dev
 * - Update BASE_URL if testing on a physical device (use your computer's LAN IP)
 */

import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, Pressable, ScrollView, ActivityIndicator } from 'react-native';

type PublicQuestion = {
  id: string;
  sport: 'football' | 'baseball';
  prompt: string;
  options: string[];
};

type AttemptResult = {
  questionId: string;
  isCorrect: boolean;
  correctIndex: number | null;
  explanation: string | null;
  error?: string;
};

const BASE_URL = 'http://localhost:3000';

export default function RulesQuizScreen() {
  const [loading, setLoading] = useState(true);
  const [sport, setSport] = useState<'football' | 'baseball'>('football');
  const [questions, setQuestions] = useState<PublicQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState<{ scorePercent: number; results: AttemptResult[] } | null>(null);
  const canSubmit = useMemo(() => questions.length > 0 && questions.every(q => answers[q.id] !== undefined), [questions, answers]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setResults(null);
      setAnswers({});
      try {
        const res = await fetch(`${BASE_URL}/api/questions?sport=${sport}&limit=3`);
        const data = await res.json();
        if (!cancelled) setQuestions(data.questions ?? []);
      } catch (e) {
        if (!cancelled) setQuestions([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [sport]);

  async function submit() {
    setSubmitting(true);
    setResults(null);
    try {
      const payload = {
        userId: 'demo-user',
        sport,
        answers: questions.map(q => ({ questionId: q.id, selectedIndex: answers[q.id] })),
      };
      const res = await fetch(`${BASE_URL}/api/attempts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setResults({ scorePercent: data.scorePercent, results: data.results });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 48 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 8 }}>Rules Quiz</Text>

      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
        <Pressable
          onPress={() => setSport('football')}
          style={{
            paddingVertical: 10,
            paddingHorizontal: 12,
            borderRadius: 10,
            borderWidth: 1,
            opacity: sport === 'football' ? 1 : 0.6,
          }}
        >
          <Text>Football</Text>
        </Pressable>

        <Pressable
          onPress={() => setSport('baseball')}
          style={{
            paddingVertical: 10,
            paddingHorizontal: 12,
            borderRadius: 10,
            borderWidth: 1,
            opacity: sport === 'baseball' ? 1 : 0.6,
          }}
        >
          <Text>Baseball</Text>
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator />
      ) : (
        questions.map((q, idx) => (
          <View key={q.id} style={{ marginBottom: 18, padding: 12, borderWidth: 1, borderRadius: 12 }}>
            <Text style={{ fontWeight: '700', marginBottom: 8 }}>{idx + 1}. {q.prompt}</Text>

            {q.options.map((opt, i) => {
              const selected = answers[q.id] === i;
              return (
                <Pressable
                  key={i}
                  onPress={() => setAnswers(prev => ({ ...prev, [q.id]: i }))}
                  style={{
                    paddingVertical: 10,
                    paddingHorizontal: 10,
                    borderWidth: 1,
                    borderRadius: 10,
                    marginTop: 8,
                    opacity: selected ? 1 : 0.85,
                  }}
                >
                  <Text>{selected ? '✅ ' : ''}{opt}</Text>
                </Pressable>
              );
            })}
          </View>
        ))
      )}

      <Pressable
        onPress={submit}
        disabled={!canSubmit || submitting || loading}
        style={{
          paddingVertical: 14,
          borderRadius: 12,
          borderWidth: 1,
          alignItems: 'center',
          opacity: (!canSubmit || submitting || loading) ? 0.6 : 1,
        }}
      >
        <Text style={{ fontWeight: '700' }}>{submitting ? 'Submitting...' : 'Submit Answers'}</Text>
      </Pressable>

      {results && (
        <View style={{ marginTop: 18, padding: 12, borderWidth: 1, borderRadius: 12 }}>
          <Text style={{ fontWeight: '800', marginBottom: 8 }}>Score: {results.scorePercent}%</Text>
          {results.results.map(r => (
            <View key={r.questionId} style={{ marginTop: 10 }}>
              <Text style={{ fontWeight: '700' }}>{r.questionId}: {r.isCorrect ? 'Correct ✅' : 'Incorrect ❌'}</Text>
              {r.error ? <Text>{r.error}</Text> : null}
              {r.explanation ? <Text style={{ marginTop: 4 }}>{r.explanation}</Text> : null}
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
