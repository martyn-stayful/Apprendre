// Apple requires apps with sign-up to let people delete their account in the app.
// Everything the person made goes with it (lessons, items and attempts cascade).
import { db } from '../_lib/db.js';
import { route, ok } from '../_lib/http.js';
import { withAuth } from '../_lib/auth.js';
export default route('DELETE', withAuth(async (req, res, user) => {
  await db()`delete from users where id = ${user.id}::uuid`;
  return ok(res, { deleted: true });
}));
