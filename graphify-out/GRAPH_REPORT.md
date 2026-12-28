# Graph Report - apprendre  (2026-12-28)

## Corpus Check
- 52 files · ~187,019 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: .example 1, (none) 1)

## Summary
- 316 nodes · 708 edges · 12 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c8f25649`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- auth.js
- functions
- _lib/sticking.js
- extract-builtin.mjs
- package.json
- db.js
- helpers.js
- Apprendre
- story.js
- db
- schema.js
- import.js

## God Nodes (most connected - your core abstractions)
1. `db()` - 27 edges
2. `bad()` - 22 edges
3. `ok()` - 21 edges
4. `route()` - 21 edges
5. `functions` - 19 edges
6. `withAuth()` - 17 edges
7. `body()` - 15 edges
8. `mc()` - 11 edges
9. `choice()` - 11 edges
10. `typed()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `currentUser()` --calls--> `db()`  [EXTRACTED]
  api/_lib/auth.js → api/_lib/db.js
- `withAuth()` --calls--> `ensureSchema()`  [EXTRACTED]
  api/_lib/auth.js → api/_lib/db.js
- `readUpload()` --calls--> `parseMaterial()`  [EXTRACTED]
  api/uploads/parse.js → api/_lib/claude.js
- `importContent()` --calls--> `db()`  [EXTRACTED]
  api/_lib/import.js → api/_lib/db.js
- `respond()` --calls--> `ok()`  [EXTRACTED]
  api/partners.js → api/_lib/http.js

## Import Cycles
- None detected.

## Communities (12 total, 0 thin omitted)

### Community 0 - "auth.js"
Cohesion: 0.14
Nodes (24): clearSessionCookie(), currentUser(), hashPassword(), issueToken(), normaliseEmail(), readCookie(), secret(), setSessionCookie() (+16 more)

### Community 1 - "functions"
Cohesion: 0.05
Nodes (39): maxDuration, maxDuration, maxDuration, maxDuration, maxDuration, maxDuration, maxDuration, maxDuration (+31 more)

### Community 2 - "_lib/sticking.js"
Cohesion: 0.09
Nodes (35): client(), closeTruncated(), EMPTY_SECTIONS, explain(), imageBlock(), openBrackets(), parseJson(), parseMaterial() (+27 more)

### Community 3 - "extract-builtin.mjs"
Cohesion: 0.07
Nodes (19): SCHEMA_SQL, root, routes, close, context, dataSection, extras, html (+11 more)

### Community 4 - "package.json"
Cohesion: 0.08
Nodes (27): deleteBlobs(), store(), stored(), dependencies, bcryptjs@^3.0.2, jose@^6.1.0, @neondatabase/serverless@^1.0.1, @vercel/blob@^1.1.1 (+19 more)

### Community 5 - "db.js"
Cohesion: 0.15
Nodes (19): ensurePacks(), ensureSchema(), loadPacks(), migrate(), SCHEMA_VERSION, schemaStatements(), applySchema(), seedBuiltins() (+11 more)

### Community 6 - "helpers.js"
Cohesion: 0.34
Nodes (12): choice(), drills(), forms(), lines(), mc(), placed(), spot(), typed() (+4 more)

### Community 7 - "Apprendre"
Cohesion: 0.09
Nodes (22): 1. A Neon database, 2. Environment variables, 3. Deploy, then open it, Apprendre, Bite-size reviews, Costs, Doing the database setup from a terminal instead, How it fits together (+14 more)

### Community 8 - "story.js"
Cohesion: 0.18
Nodes (16): checkStory(), escapeAttr(), fold(), FORMAT, GeneratedStory, GENRES, LENGTHS, missingTargets() (+8 more)

### Community 9 - "db"
Cohesion: 0.25
Nodes (12): groupBy(), isMultipleChoice(), loadContent(), PACK_DATES, db(), tx(), link(), listPartners() (+4 more)

### Community 10 - "schema.js"
Cohesion: 0.14
Nodes (13): Card, Concept, Deck, Drill, GrammarNote, ParsedContent, Quiz, QuizQuestion (+5 more)

### Community 11 - "import.js"
Cohesion: 0.33
Nodes (8): claim(), importContent(), slugify(), usedSlugs(), validQuestion(), loadPages(), readUpload(), tokenSummary()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `route()` connect `auth.js` to `extract-builtin.mjs`, `db.js`, `story.js`, `db`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **Should `auth.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13829787234042554 - nodes in this community are weakly interconnected._
- **Why does `@neondatabase/serverless` connect `package.json` to `db.js`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `functions` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._
- **Why does `zod` connect `_lib/sticking.js` to `package.json`, `story.js`, `schema.js`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `_lib/sticking.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09176788124156546 - nodes in this community are weakly interconnected._
- **Should `extract-builtin.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.07258064516129033 - nodes in this community are weakly interconnected._