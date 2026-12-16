# Revise (working name)

Subject-agnostic sibling of Apprendre. Upload your latest lesson (photo, PDF or pasted notes) and Claude builds
notes and practice from it. The app tracks which topics and items you get wrong and builds each session around those.

- `api/` Vercel functions. Bearer-token auth, Neon Postgres, Claude builds lessons in the background (`waitUntil`).
- `api/_lib/weak.js` the weak-spot logic (tested: `npm test`, no database needed).
- `public/` the app, plain HTML/JS, mobile first. `privacy.html` is the policy (placeholders marked NEEDS-MARTYN).
- `ios/` Capacitor wrapper. `public/config.js` holds the API address the iOS app talks to (replace `REVISE_API_HOST`).
- Local: copy `.env.example` to `.env.local`, then `node scripts/dev-server.mjs`. `REVISE_FAKE_LESSON=file.json` serves a canned lesson without a Claude key (ignored on Vercel).

Env vars: `DATABASE_URL`, `ANTHROPIC_API_KEY`, `AUTH_SECRET`, `SIGNUP_CODE` (invite code, keeps strangers from spending Claude credits).

Trial users are adults (18+) only: no tracking, no ads. The French app in the repo root is untouched.
