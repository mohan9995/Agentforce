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
- Include 1 to 2 valid Mermaid diagrams (using fenced \`\`\`mermaid blocks, such as flowchart LR/TD or sequenceDiagram) to visually explain the architecture, data flow, or execution lifecycle. Quote node labels that contain parentheses or special characters.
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

// Optionally generate a hero cover image using Gemini Imagen (graceful fallback on error/quota)
async function generateCoverImage(topicTitle, filename) {
  const imagePrompt = `Minimalist modern dark-mode technical editorial illustration for a Salesforce Agentforce developer blog post titled "${topicTitle}". Clean geometric nodes, subtle indigo and cyan glowing accents, abstract AI architecture network diagram aesthetic, crisp vector style, no text or words in the image, 16:9 widescreen composition.`;
  try {
    const imgRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instances: [{ prompt: imagePrompt }],
          parameters: { sampleCount: 1, aspectRatio: '16:9' },
        }),
      }
    );
    if (!imgRes.ok) {
      console.warn(`Image generation skipped (${imgRes.status}):`, await imgRes.text());
      return null;
    }
    const imgData = await imgRes.json();
    const b64 = imgData.predictions?.[0]?.bytesBase64Encoded;
    if (!b64) {
      console.warn('Image generation returned no image data; continuing without cover image.');
      return null;
    }
    const imgDir = path.resolve('public/images/blog');
    fs.mkdirSync(imgDir, { recursive: true });
    const imgPath = path.join(imgDir, filename);
    fs.writeFileSync(imgPath, Buffer.from(b64, 'base64'));
    console.log(`Generated cover image: ${imgPath}`);
    return `/images/blog/${filename}`;
  } catch (err) {
    console.warn('Image generation failed; continuing without cover image:', err.message);
    return null;
  }
}

const coverImage = await generateCoverImage(topic, `${today}-${slug}.png`);
const coverLine = coverImage ? `coverImage: "${coverImage}"\n` : '';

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
${coverLine}---

`;

const outDir = path.resolve('src/content/blog');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, `${today}-${slug}.mdx`);
fs.writeFileSync(outFile, frontmatter + body + '\n', 'utf8');

state.nextIndex += 1;
fs.writeFileSync(topicsPath, JSON.stringify(state, null, 2) + '\n', 'utf8');

console.log(`Published: ${outFile} (nextIndex -> ${state.nextIndex})`);
