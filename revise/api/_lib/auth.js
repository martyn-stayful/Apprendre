import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { db, ensureSchema } from './db.js';
import { bad } from './http.js';

const MAX_AGE = 60 * 60 * 24 * 180;

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) throw new Error('AUTH_SECRET is not set (or too short).');
  return new TextEncoder().encode(s);
}

export const hashPassword = (p) => bcrypt.hash(p, 10);
export const verifyPassword = (p, h) => bcrypt.compare(p, h);
export const normaliseEmail = (e) => String(e || '').trim().toLowerCase();

export const issueToken = (uid) =>
  new SignJWT({ uid }).setProtectedHeader({ alg: 'HS256' }).setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`).sign(secret());

export async function currentUser(req) {
  const m = /^Bearer (.+)$/.exec(req.headers?.authorization || '');
  if (!m) return null;
  let uid;
  try { ({ payload: { uid } = {} } = await jwtVerify(m[1], secret())); } catch { return null; }
  if (!uid) return null;
  const rows = await db()`select id, email, name from users where id = ${uid}::uuid limit 1`;
  return rows[0] || null;
}

export function withAuth(handler) {
  return async (req, res) => {
    await ensureSchema();
    const user = await currentUser(req);
    if (!user) return bad(res, 'Not signed in', 401);
    return handler(req, res, user);
  };
}
