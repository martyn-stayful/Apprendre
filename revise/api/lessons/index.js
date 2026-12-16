import { db } from '../_lib/db.js';
import { route, body, ok, bad } from '../_lib/http.js';
import { withAuth } from '../_lib/auth.js';
import { itemState } from '../_lib/weak.js';

const MAX_FILES = 8;
const MAX_B64 = 3_000_000;

/** GET: my lessons with a weak-spot count each. POST: create a lesson (parsing is a separate call). */
export default route(['GET', 'POST'], withAuth(async (req, res, user) => {
  const sql = db();
  if (req.method === 'GET') {
    const lessons = await sql`
      select id, title, subject, status, error, summary, created_at,
             (select count(*)::int from items i where i.lesson_id = l.id) as item_count
        from lessons l where user_id = ${user.id}::uuid order by created_at desc`;
    const rows = await sql`
      select i.id, i.lesson_id,
             coalesce((select array_agg(a.correct order by a.created_at desc)
                         from (select correct, created_at from attempts
                                where user_id = ${user.id}::uuid and item_id = i.id
                                order by created_at desc limit 6) a), '{}') as hist
        from items i where i.user_id = ${user.id}::uuid`;
    const weak = {};
    for (const r of rows) if (itemState(r.hist).status === 'weak') weak[r.lesson_id] = (weak[r.lesson_id] || 0) + 1;
    return ok(res, { lessons: lessons.map((l) => ({ ...l, weak_count: weak[l.id] || 0 })) });
  }

  const b = body(req);
  const text = String(b.text || '').trim();
  const files = Array.isArray(b.files) ? b.files : [];
  if (!text && !files.length) return bad(res, 'Add a photo, a PDF or some text from the lesson.');
  if (files.length > MAX_FILES) return bad(res, `Up to ${MAX_FILES} pages per lesson.`);
  for (const f of files) {
    if (!f?.base64 || f.base64.length > MAX_B64) return bad(res, 'One of the files is missing or over 3MB. Try a smaller photo.');
  }
  const [l] = await sql`
    insert into lessons (user_id, title, subject, raw_text, files, instruction)
    values (${user.id}::uuid, ${String(b.title || '').slice(0, 120)}, ${String(b.subject || '').slice(0, 60)},
            ${text || null}, ${JSON.stringify(files)}::jsonb, ${String(b.instruction || '').slice(0, 500)})
    returning id`;
  return ok(res, { id: l.id });
}));
