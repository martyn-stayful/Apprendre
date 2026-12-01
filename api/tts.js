import { createHash } from 'node:crypto';
import { route, body, bad, ok } from './_lib/http.js';
import { withAuth } from './_lib/auth.js';

// A natural French voice, from OpenAI's text-to-speech. It costs about
// $0.015 for a minute of audio, and every phrase is stored after its first
// play, so a phrase is only ever paid for once.
const MODEL = 'gpt-4o-mini-tts';
const VOICE = 'coral';
const INSTRUCTIONS = 'Speak clear, natural French from France, warm and unhurried, like a patient teacher. Pronounce every word fully and distinctly.';
const MAX_CHARS = 500;

const keyFor = (text) => 'tts/' + createHash('sha256').update(`${MODEL}|${VOICE}|${text}`).digest('hex') + '.mp3';

async function stored(path) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const { head } = await import('@vercel/blob');
    const info = await head(path);
    const r = await fetch(info.url);
    return r.ok ? Buffer.from(await r.arrayBuffer()) : null;
  } catch { return null; }
}

async function store(path, audio) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  try {
    const { put } = await import('@vercel/blob');
    await put(path, audio, { access: 'public', contentType: 'audio/mpeg', addRandomSuffix: false, allowOverwrite: true });
  } catch (err) { console.error('Could not keep the audio for next time', err); }
}

// GET  -> { enabled }   whether the cloud voice is switched on
// POST { text } -> audio/mpeg
export default route(['GET', 'POST'], withAuth(async (req, res) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (req.method === 'GET') return ok(res, { enabled: !!apiKey });
  if (!apiKey) return bad(res, 'The cloud voice is not switched on', 501);

  const text = String(body(req).text || '').replace(/\s+/g, ' ').trim();
  if (!text) return bad(res, 'Nothing to say');
  if (text.length > MAX_CHARS) return bad(res, 'That is too long to read in one go', 413);

  const path = keyFor(text);
  let audio = await stored(path);
  if (!audio) {
    const r = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: MODEL, voice: VOICE, input: text, instructions: INSTRUCTIONS, response_format: 'mp3' }),
    });
    if (!r.ok) {
      console.error('OpenAI speech failed', r.status, (await r.text()).slice(0, 300));
      return bad(res, 'The cloud voice is not available right now', 502);
    }
    audio = Buffer.from(await r.arrayBuffer());
    await store(path, audio);
  }
  res.status(200).setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Cache-Control', 'private, max-age=31536000, immutable');
  res.send(audio);
}));
