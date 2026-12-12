import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreDeltaForEvent } from '../src/match-events.js';

test('a home goal increments the home score', () => {
  assert.deepEqual(scoreDeltaForEvent('Гол', 10, 10, 20), { home: 1, away: 0 });
});

test('an away penalty increments the away score', () => {
  assert.deepEqual(scoreDeltaForEvent('Пенальти забит', 20, 10, 20), { home: 0, away: 1 });
});

test('an own goal increments the opponent score', () => {
  assert.deepEqual(scoreDeltaForEvent('Автогол', 10, 10, 20), { home: 0, away: 1 });
});

test('non-scoring events do not change the score', () => {
  assert.deepEqual(scoreDeltaForEvent('Жёлтая карточка', 10, 10, 20), { home: 0, away: 0 });
});

test('an event from a club outside the match is rejected', () => {
  assert.throws(() => scoreDeltaForEvent('Гол', 30, 10, 20), TypeError);
});
