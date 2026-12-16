// The app talks to this API from a native shell (origin capacitor://localhost),
// so every answer carries CORS headers. Auth is a bearer token, never a cookie.
function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
}

export const ok = (res, data = {}) => res.status(200).json(data);
export const bad = (res, message, status = 400) => res.status(status).json({ error: message });

export function route(methods, handler) {
  const allowed = Array.isArray(methods) ? methods : [methods];
  return async (req, res) => {
    cors(res);
    if (req.method === 'OPTIONS') return res.status(204).end();
    if (!allowed.includes(req.method)) return bad(res, `Method ${req.method} not allowed`, 405);
    try {
      return await handler(req, res);
    } catch (err) {
      console.error(`[${req.method} ${req.url}]`, err);
      if (res.headersSent) return;
      return bad(res, err?.message || 'Something went wrong', err?.status || 500);
    }
  };
}

export function body(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  return req.body;
}
