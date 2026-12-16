// Runs the weak-spot and answer-checking logic with real inputs. No database needed.
import assert from 'node:assert/strict';
import { itemState, topicSummary, focusSet, answerMatches } from '../api/_lib/weak.js';
import { Lesson } from '../api/_lib/schema.js';

// itemState
assert.equal(itemState([]).status, 'new');
assert.equal(itemState([false]).status, 'weak');
assert.equal(itemState([true, false, false]).status, 'weak');      // right once, but a pattern of misses
assert.equal(itemState([true, true, false, false]).status, 'learning'); // old misses fade but it isn't solid yet
assert.equal(itemState([true]).status, 'learning');                // one right is not yet solid
assert.equal(itemState([true, true, true, true]).status, 'solid');
assert.equal(itemState([false, true, true, true]).status, 'weak'); // last answer wrong always counts

// topics + focus
const items = [
  { id: 'a', topic: 'Factorising' }, { id: 'b', topic: 'Factorising' },
  { id: 'c', topic: 'Fractions' }, { id: 'd', topic: 'Fractions' }, { id: 'e', topic: 'Fractions' },
];
const hist = { a: [false, false], b: [true, true, true], c: [true, true], d: [false] };
const ts = topicSummary(items, hist);
assert.equal(ts[0].topic, 'Factorising');   // the weaker topic sorts first
assert.equal(ts[0].weak, 1);
assert.equal(ts[0].accuracy, 60);
const set = focusSet(items, hist, 5, () => 0.5);
assert.equal(set.length, 5);
assert.equal(new Set(set.map((x) => x.id)).size, 5);               // no repeats
assert.ok(['a', 'd'].includes(set[0].id) || set.slice(0, 3).some((x) => x.state === 'weak'));
const small = focusSet(items, hist, 2, () => 0.5);
assert.deepEqual(small.map((x) => x.state).sort(), ['weak', 'weak']); // 2 slots go to the 2 weak items

// answers
assert.ok(answerMatches('  Paris. ', { answer: 'Paris' }));
assert.ok(answerMatches('0.5', { answer: '1/2', accept: ['0.5'] }));
assert.ok(answerMatches('12.0', { answer: '12' }));
assert.ok(answerMatches('1,000', { answer: '1000' }));
assert.ok(!answerMatches('', { answer: '' }));
assert.ok(!answerMatches('13', { answer: '12' }));

// schema
const good = { title: 't', items: [{ kind: 'choice', topic: 'x', prompt: 'p', answer: 'b', options: ['a', 'b', 'c', 'd'], explanation: 'e' }] };
assert.ok(Lesson.safeParse(good).success);
assert.ok(!Lesson.safeParse({ ...good, items: [{ ...good.items[0], answer: 'zzz' }] }).success);
assert.ok(!Lesson.safeParse({ ...good, items: [{ ...good.items[0], options: ['a', 'b'] }] }).success);
console.log('all logic checks passed');
