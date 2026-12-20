import fs from 'node:fs';
import path from 'node:path';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Missing GEMINI_API_KEY');
  process.exit(1);
}

const topicsPath = path.resolve('topics.json');
const state = JSON.parse(fs.readFileSync(topicsPath, 'utf8'));

if (state.nextIndex >= state.topics.length) {
  console.log('All topics have been published! Add more topics to topics.json.');
  process.exit(0);
}

const topic = state.topics[state.nextIndex];
const today = new Date().toISOString().split('T')[0];
const slug = topic
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '');

const prompt = `Write a practical, developer-focused technical blog post in MDX (pure Markdown only, no JSX imports) for Agentforce Hub (agentforce.mysalesforce.in).

Topic: "${topic}"

Requirements:
- Start with a brief, direct intro explaining why this matters for Salesforce developers.
- Use clean H2/H3 sections, concrete steps, and a short Salesforce example (Apex, Flow, or config snippet) where helpful.
- End with a concise "Key Takeaways" bullet list.
- Output ONLY the MDX body (no YAML frontmatter, no outer markdown code fences).`;

const res = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${API_KEY}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  }
);

if (!res.ok) {
  console.error('Gemini API error:', res.status, await res.text());
  process.exit(1);
}

const data = await res.json();
const body = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
if (!body) {
  console.error('Empty response from Gemini API');
  process.exit(1);
}

const safeTopic = topic.replace(/"/g, '\\"');
const frontmatter = `---
title: "${safeTopic}"
description: "Daily Agentforce guide covering ${safeTopic}."
author: "Agentforce Hub Expert"
pubDate: ${today}
tags: ["agentforce", "salesforce", "daily-blog"]
category: "Daily Blog"
difficulty: "Intermediate"
featured: false
---

`;

const outDir = path.resolve('src/content/blog');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, `${today}-${slug}.mdx`);
fs.writeFileSync(outFile, frontmatter + body + '\n', 'utf8');

state.nextIndex += 1;
fs.writeFileSync(topicsPath, JSON.stringify(state, null, 2) + '\n', 'utf8');

console.log(`Published: ${outFile} (nextIndex -> ${state.nextIndex})`);
