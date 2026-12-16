// Local stand-in for Vercel: serves public/ and maps /api/* onto the handler files.
import http from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { pathToFileURL } from 'node:url';
const root = new URL('..', import.meta.url).pathname;
for (const l of readFileSync(join(root, '.env.local'), 'utf8').split('\n')) {
  const m = /^(\w+)="?(.*?)"?$/.exec(l); if (m) process.env[m[1]] ||= m[2];
}
const types = { '.html': 'text/html', '.js': 'text/javascript' };
http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname.startsWith('/api/')) {
    let file = join(root, u.pathname + '.js');
    if (!existsSync(file)) file = join(root, u.pathname, 'index.js');
    if (!existsSync(file)) { res.statusCode = 404; return res.end('{"error":"not found"}'); }
    const chunks = []; for await (const c of req) chunks.push(c);
    const raw = Buffer.concat(chunks).toString();
    req.body = raw ? JSON.parse(raw) : undefined;
    req.query = Object.fromEntries(u.searchParams);
    res.status = (c) => { res.statusCode = c; return res; };
    res.json = (o) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); };
    return (await import(pathToFileURL(file))).default(req, res);
  }
  const f = join(root, 'public', u.pathname === '/' ? 'index.html' : u.pathname);
  if (!existsSync(f)) { res.statusCode = 404; return res.end('nope'); }
  res.setHeader('Content-Type', types[extname(f)] || 'text/plain'); res.end(readFileSync(f));
}).listen(3111, () => console.log('http://localhost:3111'));
