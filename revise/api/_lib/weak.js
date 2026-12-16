// How the app decides what you are weak at. Pure functions, so they can be tested.
//
// An item's history is its attempts, newest first: [true, false, ...] (true = right).
// Recent answers count for more, so a card you got wrong in September and right
// the last three times stops being treated as a weak spot.

const WEIGHTS = [1, 0.7, 0.5, 0.35, 0.25, 0.18];

export function itemState(history) {
  if (!history.length) return { status: 'new', weakness: 0.5, attempts: 0 };
  let wrong = 0, total = 0;
  history.slice(0, WEIGHTS.length).forEach((right, i) => {
    total += WEIGHTS[i];
    if (!right) wrong += WEIGHTS[i];
  });
  let weakness = wrong / total;
  if (!history[0]) weakness = Math.min(1, weakness + 0.2);   // the last answer was wrong
  let status;
  if (!history[0] || weakness >= 0.5) status = 'weak';
  else if (history.length >= 2 && history[1] && weakness < 0.2) status = 'solid';
  else status = 'learning';
  return { status, weakness, attempts: history.length };
}

/** One row per topic: how many items, how many are weak, and accuracy so far. */
export function topicSummary(items, histories) {
  const by = new Map();
  for (const it of items) {
    const h = histories[it.id] || [];
    const s = itemState(h);
    const t = by.get(it.topic) || { topic: it.topic, items: 0, weak: 0, solid: 0, new: 0, right: 0, answered: 0 };
    t.items++;
    if (s.status !== 'learning') t[s.status]++;
    t.answered += h.length;
    t.right += h.filter(Boolean).length;
    by.set(it.topic, t);
  }
  return [...by.values()].map((t) => ({
    ...t,
    accuracy: t.answered ? Math.round((100 * t.right) / t.answered) : null,
  })).sort((a, b) => (b.weak - a.weak) || (a.accuracy ?? 101) - (b.accuracy ?? 101));
}

/**
 * The practice session: the weakest items first, a few unseen ones so new
 * material still gets covered, and a couple of solid ones so nothing quietly
 * decays. `rand` is injectable for tests.
 */
export function focusSet(items, histories, size = 12, rand = Math.random) {
  const scored = items.map((it) => {
    const s = itemState(histories[it.id] || []);
    return { it, s, key: s.weakness + rand() * 0.15 };
  });
  const weak = scored.filter((x) => x.s.status === 'weak').sort((a, b) => b.key - a.key);
  const fresh = scored.filter((x) => x.s.status === 'new').sort((a, b) => b.key - a.key);
  const mid = scored.filter((x) => x.s.status === 'learning').sort((a, b) => b.key - a.key);
  const solid = scored.filter((x) => x.s.status === 'solid').sort((a, b) => b.key - a.key);

  const out = [];
  const take = (list, n) => { while (n-- > 0 && list.length && out.length < size) out.push(list.shift()); };
  take(weak, Math.ceil(size * 0.6));
  take(fresh, Math.ceil(size * 0.25));
  take(mid, size);
  take(fresh, size);
  take(weak, size);
  take(solid, size);
  // Shuffle lightly so the weakest aren't always in the same order.
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.map((x) => ({ ...x.it, state: x.s.status }));
}

/** Short-answer check: case, spacing and trailing punctuation don't matter; numbers compare as numbers. */
export function normaliseAnswer(s) {
  return String(s ?? '').toLowerCase().normalize('NFC').replace(/\s+/g, ' ').trim()
    .replace(/^['"]+|[.,;:!?'"]+$/g, '').trim();
}
export function answerMatches(given, item) {
  const g = normaliseAnswer(given);
  if (!g) return false;
  const targets = [item.answer, ...(item.accept || [])].map(normaliseAnswer);
  if (targets.includes(g)) return true;
  const gn = Number(g.replace(/,/g, ''));
  return Number.isFinite(gn) && g !== '' && targets.some((t) => {
    const tn = Number(t.replace(/,/g, ''));
    return Number.isFinite(tn) && Math.abs(tn - gn) < 1e-9;
  });
}
