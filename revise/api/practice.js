import { db } from './_lib/db.js';
import { route, body, ok, bad } from './_lib/http.js';
import { withAuth } from './_lib/auth.js';
import { focusSet, topicSummary } from './_lib/weak.js';

// GET ?lesson=<id>   focus session for one lesson (omit for all lessons)
// GET ?topic=<name>  limit to one topic
// POST {results:[{itemId, correct}]}  record answers
export default route(['GET', 'POST'], withAuth(async (req, res, user) => {
  const sql = db();
  if (req.method === 'POST') {
    const results = (body(req).results || []).slice(0, 200);
    if (!results.length) return bad(res, 'No results');
    await sql.transaction(results.map((r) => sql`
      insert into attempts (user_id, item_id, correct)
      select ${user.id}::uuid, i.id, ${!!r.correct} from items i
       where i.id = ${String(r.itemId)}::uuid and i.user_id = ${user.id}::uuid`));
    return ok(res, { saved: results.length });
  }

  const lesson = String(req.query?.lesson || '');
  const topic = String(req.query?.topic || '');
  const items = await sql`
    select i.id, i.lesson_id, i.kind, i.topic, i.prompt, i.answer, i.options, i.accept, i.explanation
      from items i join lessons l on l.id = i.lesson_id
     where i.user_id = ${user.id}::uuid
       and (${lesson} = '' or i.lesson_id = ${lesson || '00000000-0000-0000-0000-000000000000'}::uuid)
       and (${topic} = '' or i.topic = ${topic})`;
  const att = await sql`
    select item_id, correct from attempts where user_id = ${user.id}::uuid order by created_at desc limit 5000`;
  const hist = {};
  for (const a of att) { const h = (hist[a.item_id] ||= []); if (h.length < 6) h.push(a.correct); }
  return ok(res, { items: focusSet(items, hist, 12), topics: topicSummary(items, hist) });
}));
