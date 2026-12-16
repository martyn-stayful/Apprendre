import Anthropic from '@anthropic-ai/sdk';
import { Lesson, LessonShape } from './schema.js';

const MODEL = process.env.REVISE_MODEL || 'claude-sonnet-5-5';
let _c;
const client = () => (_c ||= new Anthropic());

const SYSTEM = `You turn what a student has just been taught into revision material.

You are given a lesson: a photo of notes or a worksheet, a PDF, or pasted text. It could be any subject: a language, GCSE maths, science, history, a professional course. Read it, work out what it teaches, and build practice FROM it. The lesson is the syllabus. Do not add topics it does not cover.

Build:
- notes: 2 to 6 short explainers of the ideas the lesson teaches, in plain words. For anything procedural (maths, science, grammar rules) include at least one fully worked example, step by step, with real numbers or a real sentence. Write maths in plain text (x^2, sqrt(x), 3/4), not LaTeX.
- items: the practice. Three kinds:
  * "card": a prompt on the front and the answer on the back (vocabulary, definitions, dates, formulas, facts). 
  * "choice": a question with exactly 4 options. "answer" must be exactly one of the options. Wrong options must be mistakes a student would really make, never silly.
  * "short": the student types the answer. Use for calculations, translations, one-word or one-number answers. Put the single correct answer in "answer" and any other acceptable forms in "accept" (e.g. "0.5" and "1/2"). Keep answers short enough to type and to check mechanically.
- every item has a "topic": a 1 to 4 word label for the idea it tests (e.g. "Quadratic factorising", "Past tense"). Use the same label for items testing the same idea, and between 2 and 8 topics per lesson, because the app tracks weak spots by topic.
- every item has an "explanation": one or two sentences saying why the answer is right and what the usual mistake is. For maths, show the working. This is what a student reads after getting it wrong, so make it teach.

Rules:
- Never invent facts, vocabulary, formulas or answers that the lesson does not support. If something in a photo is unreadable, leave it out. If the lesson itself contains an error, follow the lesson and mention it in the summary.
- Check every answer is correct before you write it. For maths, solve each question properly.
- Mix the kinds. Aim for 15 to 30 items, more only if the lesson is long.
- "title": a short name for the lesson. "subject": the subject in one or two words. "summary": one sentence on what the lesson covered.
- Write in the language the lesson is taught in for target-language content, and in English for everything else.

Reply with ONE JSON object and nothing else: no prose, no markdown fence. It must validate against this JSON Schema:

${LessonShape}`;

function parseJson(raw) {
  let t = raw.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a === -1 || b === -1) throw new Error('no JSON object in the reply');
  return JSON.parse(t.slice(a, b + 1));
}

export async function buildLesson({ text, files = [], instruction }) {
  // Local testing only: serve a canned lesson instead of calling Claude (never honoured in production).
  if (process.env.REVISE_FAKE_LESSON && !process.env.VERCEL) {
    const { readFileSync } = await import('node:fs');
    return Lesson.parse(JSON.parse(readFileSync(process.env.REVISE_FAKE_LESSON, 'utf8')));
  }
  const content = [];
  files.forEach((f, i) => {
    if (files.length > 1) content.push({ type: 'text', text: `--- Page ${i + 1} of ${files.length} ---` });
    content.push(f.mimeType === 'application/pdf'
      ? { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: f.base64 } }
      : { type: 'image', source: { type: 'base64', media_type: f.mimeType || 'image/jpeg', data: f.base64 } });
  });
  content.push({
    type: 'text',
    text: (files.length ? 'The attached pages are one lesson, in order.' : `Here is the lesson:\n\n${text}`) +
      (instruction ? `\n\nThe student asked: ${instruction}` : '') +
      '\n\nBuild the revision material. Reply with the JSON object only.',
  });

  let problem = '';
  for (let attempt = 0; attempt < 2; attempt++) {
    const msgs = [{ role: 'user', content: attempt ? content.concat([{ type: 'text', text: `Your last reply could not be used (${problem}). Reply again with valid JSON only, a bit shorter.` }]) : content }];
    const msg = await client().messages.stream({ model: MODEL, max_tokens: 24000, system: SYSTEM, messages: msgs }).finalMessage();
    if (msg.stop_reason === 'refusal') throw new Error('Claude could not read this material.');
    const raw = msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    try {
      const r = Lesson.safeParse(parseJson(raw));
      if (r.success) return r.data;
      const i = r.error.issues[0];
      problem = `${i.path.join('.')}: ${i.message}`;
    } catch (e) { problem = e.message; }
  }
  throw new Error(`Could not build this lesson (${problem}). Try again, or use fewer pages.`);
}
