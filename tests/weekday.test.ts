import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  findNextWeekday,
  formatIsoDate,
  nextWeekdayAfter,
  normalizeWeekday,
  parseIsoDate,
} from '../src/weekday.ts';

test('normalizes full and abbreviated weekday names', () => {
  assert.equal(normalizeWeekday('Friday'), 'friday');
  assert.equal(normalizeWeekday(' fri '), 'friday');
  assert.equal(normalizeWeekday('WED'), 'wednesday');
});

test('rejects unknown weekday names', () => {
  assert.throws(() => normalizeWeekday('funday'), /Unknown weekday/);
});

test('parses ISO dates in UTC', () => {
  const date = parseIsoDate('2024-03-01');
  assert.equal(date.toISOString(), '2024-03-01T00:00:00.000Z');
});

test('rejects impossible calendar dates', () => {
  assert.throws(() => parseIsoDate('2023-02-29'), /Invalid calendar date/);
  assert.throws(() => parseIsoDate('2024-13-01'), /Invalid month/);
  assert.throws(() => parseIsoDate('01-03-2024'), /Invalid ISO date/);
});

test('finds the next Friday after a Friday', () => {
  assert.equal(findNextWeekday('2024-03-01', 'fri'), '2024-03-08');
});

test('finds a later weekday in the same week', () => {
  assert.equal(findNextWeekday('2024-03-04', 'friday'), '2024-03-08');
});

test('crosses month and year boundaries', () => {
  assert.equal(findNextWeekday('2024-12-31', 'wed'), '2025-01-01');
});

test('formats dates with zero padding', () => {
  assert.equal(formatIsoDate(new Date(Date.UTC(2024, 0, 5))), '2024-01-05');
});

test('rejects invalid start dates', () => {
  assert.throws(() => nextWeekdayAfter(new Date(Number.NaN), 'monday'), /Invalid start date/);
});
