import { waitUntil } from '@vercel/functions';
import { db } from '../_lib/db.js';
import { route, body, ok, bad } from '../_lib/http.js';
import { withAuth } from '../_lib/auth.js';
import { buildLesson } from '../_lib/claude.js';

// Building a lesson takes a minute or two, longer than a phone keeps a request
// open. So this answers at once and carries on in the background; the app polls
// GET /api/lessons/:id until the status is ready or failed.
export default route('POST', withAuth(async (req, res, user) => {
  const { id } = body(req);
  const sql = db();
  const [l] = await sql`select * from lessons where id = ${id}::uuid and user_id = ${user.id}::uuid`;
  if (!l) return bad(res, 'Lesson not found', 404);
  if (l.status === 'parsing' && l.parsing_started_at && Date.now() - new Date(l.parsing_started_at) < 6 * 60_000) {
    return ok(res, { status: 'parsing' });
  }
  await sql`update lessons set status = 'parsing', error = null, parsing_started_at = now() where id = ${l.id}`;

  waitUntil((async () => {
    try {
      const out = await buildLesson({ text: l.raw_text, files: l.files, instruction: l.instruction });
      await sql`delete from items where lesson_id = ${l.id}`;
      const stmts = out.items.map((it, n) => sql`
        insert into items (lesson_id, user_id, kind, topic, prompt, answer, options, accept, explanation, position)
        values (${l.id}, ${user.id}::uuid, ${it.kind}, ${it.topic}, ${it.prompt}, ${it.answer},
                ${it.options ? JSON.stringify(it.options) : null}::jsonb, ${JSON.stringify(it.accept || [])}::jsonb,
                ${it.explanation || ''}, ${n})`);
      stmts.push(sql`update lessons set status = 'ready', error = null,
        title = ${l.title || out.title}, subject = ${l.subject || out.subject}, summary = ${out.summary},
        notes = ${JSON.stringify(out.notes)}::jsonb, files = '[]'::jsonb, raw_text = null where id = ${l.id}`);
      await sql.transaction(stmts);
    } catch (e) {
      console.error('parse failed', e);
      await sql`update lessons set status = 'failed', error = ${String(e.message).slice(0, 400)} where id = ${l.id}`;
    }
  })());
  return ok(res, { status: 'parsing' });
}));
