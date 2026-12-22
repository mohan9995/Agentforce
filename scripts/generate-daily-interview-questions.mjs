import fs from 'node:fs';
import path from 'node:path';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Missing GEMINI_API_KEY');
  process.exit(1);
}

const topicsPath = path.resolve('interview-topics.json');
const questionsPath = path.resolve('src/data/interview-questions.json');

const state = JSON.parse(fs.readFileSync(topicsPath, 'utf8'));
const existing = fs.existsSync(questionsPath)
  ? JSON.parse(fs.readFileSync(questionsPath, 'utf8'))
  : [];

if (!Array.isArray(state.topics) || state.topics.length === 0) {
  console.error('No topics found in interview-topics.json');
  process.exit(1);
}

const topicIndex = state.nextIndex % state.topics.length;
const topic = state.topics[topicIndex];
const today = new Date().toISOString().split('T')[0];

// Pick 5-10 questions daily (overrideable with QUESTION_COUNT env var)
const envCount = parseInt(process.env.QUESTION_COUNT || '', 10);
const count =
  Number.isInteger(envCount) && envCount >= 1 && envCount <= 20
    ? envCount
    : Math.floor(Math.random() * 6) + 5; // 5..10

const recentQuestions = existing
  .slice(0, 40)
  .map((q) => `- ${q.question}`)
  .join('\n');

const allowedDifficulties = new Set(['Beginner', 'Intermediate', 'Advanced']);

const prompt = `Generate exactly ${count} practical Salesforce Agentforce interview questions and concise, technically accurate answers for Agentforce Hub (agentforce.mysalesforce.in).

Today's focus topic: "${topic}"

Requirements:
- Return a valid JSON array ONLY (no markdown code fences, no commentary before or after).
- Each item must be a JSON object with exactly these keys:
  - "question": string (clear, realistic interview question)
  - "answer": string (concise 2–5 sentence technical answer; inline \`code\` formatting is allowed)
  - "category": string (short label such as "Atlas Reasoning", "Topics & Actions", "Apex Actions", "Flow Actions", "Prompt Builder", "Data Cloud & RAG", "Security & Trust", "Guardrails & Trust", "Testing & Debugging", "Deployment & ALM", or "Architecture")
  - "difficulty": "Beginner" | "Intermediate" | "Advanced"
- Mix difficulties across the ${count} questions (roughly 25% Beginner, 50% Intermediate, 25% Advanced).
- Do NOT duplicate or closely paraphrase any of these existing questions:
${recentQuestions || '(none yet)'}`;

const res = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${API_KEY}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
      },
    }),
  }
);

if (!res.ok) {
  console.error('Gemini API error:', res.status, await res.text());
  process.exit(1);
}

const data = await res.json();
let rawText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
if (!rawText) {
  console.error('Empty response from Gemini API');
  process.exit(1);
}

// Strip accidental markdown fences if present
rawText = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

let generated;
try {
  generated = JSON.parse(rawText);
} catch (err) {
  console.error('Failed to parse Gemini JSON output:', err.message);
  console.error(rawText);
  process.exit(1);
}

if (!Array.isArray(generated) || generated.length === 0) {
  console.error('Expected a non-empty JSON array from Gemini API');
  process.exit(1);
}

const existingNormalized = new Set(
  existing.map((q) => String(q.question || '').trim().toLowerCase())
);

let nextId = existing.reduce((max, q) => Math.max(max, Number(q.id) || 0), 0) + 1;
const added = [];

for (const item of generated) {
  const question = typeof item?.question === 'string' ? item.question.trim() : '';
  const answer = typeof item?.answer === 'string' ? item.answer.trim() : '';
  const category = typeof item?.category === 'string' && item.category.trim()
    ? item.category.trim()
    : 'Architecture';
  const difficulty = allowedDifficulties.has(item?.difficulty)
    ? item.difficulty
    : 'Intermediate';

  if (!question || !answer) continue;

  const key = question.toLowerCase();
  if (existingNormalized.has(key)) continue;
  existingNormalized.add(key);

  added.push({
    id: nextId++,
    question,
    answer,
    category,
    difficulty,
    topic,
    date: today,
  });
}

if (added.length === 0) {
  console.error('No valid unique questions were generated.');
  process.exit(1);
}

// Prepend newest questions so the JSON stays ordered newest-first
const updated = [...added.reverse(), ...existing];
fs.mkdirSync(path.dirname(questionsPath), { recursive: true });
fs.writeFileSync(questionsPath, JSON.stringify(updated, null, 2) + '\n', 'utf8');

state.nextIndex = (topicIndex + 1) % state.topics.length;
fs.writeFileSync(topicsPath, JSON.stringify(state, null, 2) + '\n', 'utf8');

console.log(
  `Added ${added.length} interview questions for "${topic}" (total: ${updated.length}, nextIndex -> ${state.nextIndex})`
);
