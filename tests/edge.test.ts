import { test } from 'node:test';
import assert from 'node:assert/strict';

import { findNextWeekday } from '../src/weekday.ts';

test('crosses a leap day', () => {
  assert.equal(findNextWeekday('2024-02-29', 'fri'), '2024-03-01');
});

test('returns the following week for a matching weekday', () => {
  assert.equal(findNextWeekday('2024-03-04', 'mon'), '2024-03-11');
});
