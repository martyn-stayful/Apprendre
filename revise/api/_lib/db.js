import { neon } from '@neondatabase/serverless';

let _sql = null;
export function db() {
  if (!_sql) {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set.');
    _sql = neon(process.env.DATABASE_URL);
  }
  return _sql;
}

/** Idempotent DDL, run once per process. Small enough that a version table isn't worth it. */
export const DDL = [
  `create extension if not exists pgcrypto`,
  `create table if not exists users (
     id uuid primary key default gen_random_uuid(),
     email text not null unique,
     name text not null default '',
     password_hash text not null,
     created_at timestamptz not null default now())`,
  `create table if not exists lessons (
     id uuid primary key default gen_random_uuid(),
     user_id uuid not null references users(id) on delete cascade,
     title text not null default '',
     subject text not null default '',
     status text not null default 'pending',
     error text,
     summary text not null default '',
     notes jsonb not null default '[]'::jsonb,
     raw_text text,
     files jsonb not null default '[]'::jsonb,
     instruction text not null default '',
     parsing_started_at timestamptz,
     created_at timestamptz not null default now())`,
  `create index if not exists lessons_user_idx on lessons (user_id, created_at desc)`,
  `create table if not exists items (
     id uuid primary key default gen_random_uuid(),
     lesson_id uuid not null references lessons(id) on delete cascade,
     user_id uuid not null references users(id) on delete cascade,
     kind text not null check (kind in ('card','choice','short')),
     topic text not null default 'General',
     prompt text not null,
     answer text not null,
     options jsonb,
     accept jsonb not null default '[]'::jsonb,
     explanation text not null default '',
     position integer not null default 0)`,
  `create index if not exists items_lesson_idx on items (lesson_id, position)`,
  `create index if not exists items_user_idx on items (user_id)`,
  `create table if not exists attempts (
     id bigserial primary key,
     user_id uuid not null references users(id) on delete cascade,
     item_id uuid not null references items(id) on delete cascade,
     correct boolean not null,
     created_at timestamptz not null default now())`,
  `create index if not exists attempts_item_idx on attempts (user_id, item_id, created_at desc)`,
];

let _ready = null;
export function ensureSchema() {
  if (!_ready) {
    _ready = (async () => {
      const sql = db();
      for (const stmt of DDL) await sql.query(stmt);
    })().catch((e) => { _ready = null; throw e; });
  }
  return _ready;
}
