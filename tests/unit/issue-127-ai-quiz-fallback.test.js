/**
 * Issue #127 — AI Quiz Generator failure for Data Science & Analytics (Easy).
 *
 * Root cause (live): the `generate-ai-quiz` Edge Function is not deployed on the
 * live Supabase project (gateway returns 404 NOT_FOUND), so supabase-js reports
 * "Failed to send a request to the Edge Function". In addition, no curated
 * Data Science & Analytics questions were classified as Easy, so the honest
 * curated fallback had nothing to return.
 *
 * These tests use MOCKED Supabase responses only; they do not call live AI.
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';

const invokeMock = vi.fn();

function chain() {
  const result = { data: null, error: null };
  const proxy = new Proxy(
    {},
    {
      get(_t, prop) {
        if (prop === 'then') return (resolve) => resolve(result);
        if (prop === 'maybeSingle' || prop === 'single') return () => Promise.resolve(result);
        return () => proxy;
      },
    }
  );
  return proxy;
}

vi.mock('../../src/lib/supabase.js', () => ({
  isConfigured: true,
  supabase: {
    functions: { invoke: (...args) => invokeMock(...args) },
    from: () => chain(),
  },
}));

import { QUIZ_BANK } from '../../src/lib/academic-catalog.js';
import { generateAiQuiz, isValidQuestion } from '../../src/services/ai-quiz.js';
import { getQuizQuestions } from '../../src/services/quiz.js';

function makeLocalStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
  };
}

const REPORTED_CONFIG = {
  subjectId: 'sub-data-science',
  subjectSlug: 'data-science',
  subjectName: 'Data Science & Analytics',
  topic: 'Basic Statistics: Mean, Median, and Mode',
  difficulty: 'easy',
  questionCount: 5,
  studentId: 'student-127',
};

describe('Issue #127 — Data Science & Analytics AI Quiz (Easy, 5 questions)', () => {
  beforeEach(() => {
    globalThis.localStorage = makeLocalStorage();
    invokeMock.mockReset();
  });

  it('T01 (mocked live AI): successful Edge Function response is returned as live AI questions', async () => {
    const aiQuestions = Array.from({ length: 5 }, (_, i) => ({
      question: `Mocked AI statistics question number ${i + 1}?`,
      options: ['A', 'B', 'C', 'D'],
      correct_answer: i % 4,
      explanation: 'Mocked explanation.',
    }));
    invokeMock.mockResolvedValue({
      data: { quizId: '11111111-1111-4111-8111-111111111111', topic: REPORTED_CONFIG.topic, difficulty: 'easy', questions: aiQuestions },
      error: null,
    });

    const res = await generateAiQuiz(REPORTED_CONFIG);
    expect(invokeMock).toHaveBeenCalledWith('generate-ai-quiz', expect.any(Object));
    expect(res.error).toBeNull();
    expect(res.data.source).toBe('ai_gemini');
    expect(res.data.isAiGenerated).toBe(true);
    expect(res.data.questions).toHaveLength(5);
  });

  it('T02: reported Edge Function failure falls back to exactly 5 curated Easy Data Science questions (labeled as fallback)', async () => {
    invokeMock.mockResolvedValue({
      data: null,
      error: { message: 'Failed to send a request to the Edge Function' },
    });

    const res = await generateAiQuiz(REPORTED_CONFIG);
    expect(res.error).toBeNull();
    expect(res.data.source).toBe('curated_fallback');
    expect(res.data.isAiGenerated).toBe(false);
    expect(res.data.fallbackReason).toContain('Failed to send a request to the Edge Function');
    expect(res.data.questions).toHaveLength(5);
  });

  it('T02b: a thrown network error from invoke also falls back to the curated Easy pool', async () => {
    invokeMock.mockRejectedValue(new Error('Failed to send a request to the Edge Function'));
    const res = await generateAiQuiz(REPORTED_CONFIG);
    expect(res.error).toBeNull();
    expect(res.data.source).toBe('curated_fallback');
    expect(res.data.questions).toHaveLength(5);
  });

  it('T03: curated Easy Data Science questions have 4 unique options, a valid correct answer, and an explanation', async () => {
    const easy = QUIZ_BANK['data-science'].filter((q) => q.difficulty === 'easy');
    expect(easy).toHaveLength(5);
    const texts = new Set(easy.map((q) => q.q));
    expect(texts.size).toBe(5);
    for (const q of easy) {
      expect(isValidQuestion({ question: q.q, options: q.options, correct_answer: q.answer })).toBe(true);
      expect(typeof q.explanation).toBe('string');
      expect(q.explanation.length).toBeGreaterThan(10);
    }

    const res = await getQuizQuestions('data-science', 5, {
      difficulty: 'easy',
      studentId: 'student-127',
      subjectSlug: 'data-science',
      subjectName: 'Data Science & Analytics',
    });
    expect(res.data).toHaveLength(5);
    expect(res.data.every((q) => q.difficulty === 'easy' && q.subject_slug === 'data-science')).toBe(true);
  });

  it('T03b: curated answer keys are mathematically correct', () => {
    const byQ = Object.fromEntries(
      QUIZ_BANK['data-science'].filter((q) => q.difficulty === 'easy').map((q) => [q.q, q.options[q.answer]])
    );
    expect(byQ['What is the arithmetic mean of 10, 20, 30, 40, and 50?']).toBe('30');
    expect(byQ['What is the median of 7, 1, 9, 3, and 5?']).toBe('5');
    expect(byQ['What is the median of 2, 4, 8, and 10?']).toBe('6');
    expect(byQ['Which value is the mode of 4, 8, 8, 2, 6, 8, 4?']).toBe('8');
    expect(byQ['Five test scores are 60, 70, 70, 80, and 220. Which measure best represents a typical score?']).toBe('Median (70)');
  });

  it('T04: other subjects keep their existing behavior (no unclassified Hard pool is invented)', async () => {
    invokeMock.mockResolvedValue({ data: null, error: { message: 'Failed to send a request to the Edge Function' } });
    const res = await generateAiQuiz({
      subjectId: 'sub-economics',
      subjectSlug: 'economics',
      subjectName: 'Economics',
      topic: 'Monetary Policy',
      difficulty: 'hard',
      questionCount: 5,
      studentId: 'student-127',
    });
    expect(res.data).toBeNull();
    expect(res.error?.code).toBe('AI_UNAVAILABLE');
  });
});
