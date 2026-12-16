import { db, ensureSchema } from '../_lib/db.js';
import { route, body, ok, bad } from '../_lib/http.js';
import { verifyPassword, issueToken, normaliseEmail } from '../_lib/auth.js';

export default route('POST', async (req, res) => {
  await ensureSchema();
  const { email, password } = body(req);
  const [u] = await db()`select id, email, name, password_hash from users where email = ${normaliseEmail(email)}`;
  if (!u || !(await verifyPassword(String(password || ''), u.password_hash))) return bad(res, 'Email or password is not right.', 401);
  return ok(res, { token: await issueToken(u.id), user: { id: u.id, email: u.email, name: u.name } });
});
