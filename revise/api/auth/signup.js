import { db, ensureSchema } from '../_lib/db.js';
import { route, body, ok, bad } from '../_lib/http.js';
import { hashPassword, issueToken, normaliseEmail } from '../_lib/auth.js';

export default route('POST', async (req, res) => {
  await ensureSchema();
  const { email, password, name, code } = body(req);
  const e = normaliseEmail(email);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return bad(res, 'Enter a valid email address.');
  if (!password || String(password).length < 8) return bad(res, 'Password must be at least 8 characters.');
  const need = process.env.SIGNUP_CODE;
  if (need && String(code || '').trim() !== need) return bad(res, 'That invite code is not right.', 403);
  const sql = db();
  if ((await sql`select 1 from users where email = ${e}`).length) return bad(res, 'That email already has an account. Sign in instead.', 409);
  const [u] = await sql`insert into users (email, name, password_hash)
    values (${e}, ${String(name || '').trim().slice(0, 80)}, ${await hashPassword(String(password))})
    returning id, email, name`;
  return ok(res, { token: await issueToken(u.id), user: u });
});
