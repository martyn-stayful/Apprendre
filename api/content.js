import { route, ok } from './_lib/http.js';
import { withAuth } from './_lib/auth.js';
import { loadContent } from './_lib/content.js';
import { db, ensurePacks } from './_lib/db.js';
import { listLessons } from './_lib/sticking.js';

/** Everything the app renders, for the signed-in learner. */
export default route('GET', withAuth(async (req, res, user) => {
  await ensurePacks();
  // Lessons on their mistakes come too, so today's plan can pick one at startup.
  const [content, sticking] = await Promise.all([loadContent(user.id), listLessons(db(), user.id)]);
  const result = { ...content, sticking };
  // The built-in lessons are Martyn's own, so they carry real first names.
  // Everyone but the owner sees neutral ones. Display text only: slugs are
  // lowercase and untouched, so progress still lines up.
  if (!user.is_admin) {
    const swapped = JSON.stringify(result)
      .replace(/Mathilde/g, 'Camille').replace(/Lois/g, 'Sam').replace(/Martyn/g, 'Alex');
    return ok(res, { content: JSON.parse(swapped) });
  }
  return ok(res, { content: result });
}));
