import { db } from '../_lib/db.js';
import { route, ok, bad } from '../_lib/http.js';
import { withAuth } from '../_lib/auth.js';
import { itemState, topicSummary } from '../_lib/weak.js';

// GET ?id=...            one lesson: notes, items, per-topic weak spots
// DELETE ?id=...         delete a lesson and its practice history
export default route(['GET', 'DELETE'], withAuth(async (req, res, user) => {
  const sql = db();
  const id = String(req.query?.id || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) return bad(res, 'Bad id');
  if (req.method === 'DELETE') {
    await sql`delete from lessons where id = ${id}::uuid and user_id = ${user.id}::uuid`;
    return ok(res, { deleted: true });
  }
  const [l] = await sql`select id, title, subject, status, error, summary, notes, created_at
                          from lessons where id = ${id}::uuid and user_id = ${user.id}::uuid`;
  if (!l) return bad(res, 'Lesson not found', 404);
  const items = await sql`select id, kind, topic, prompt, answer, options, accept, explanation
                            from items where lesson_id = ${id}::uuid order by position`;
  const att = await sql`select item_id, correct from attempts
                          where user_id = ${user.id}::uuid and item_id in (select id from items where lesson_id = ${id}::uuid)
                          order by created_at desc`;
  const hist = {};
  for (const a of att) (hist[a.item_id] ||= []).push(a.correct);
  for (const k in hist) hist[k] = hist[k].slice(0, 6);
  return ok(res, {
    lesson: l,
    items: items.map((i) => ({ ...i, state: itemState(hist[i.id] || []).status })),
    topics: topicSummary(items, hist),
  });
}));
