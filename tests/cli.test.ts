import { test } from 'node:test';
import assert from 'node:assert/strict';

import { runCli } from '../src/cli.ts';

function makeIo() {
  const out: string[] = [];
  const err: string[] = [];
  return {
    io: {
      out: (text: string) => out.push(text),
      err: (text: string) => err.push(text),
    },
    out,
    err,
  };
}

test('prints the next weekday', () => {
  const { io, out, err } = makeIo();
  const code = runCli(['2024-03-01', '--weekday', 'fri'], io);
  assert.equal(code, 0);
  assert.deepEqual(out, ['2024-03-08']);
  assert.deepEqual(err, []);
});

test('accepts the short weekday flag', () => {
  const { io, out } = makeIo();
  const code = runCli(['2024-03-04', '-w', 'friday'], io);
  assert.equal(code, 0);
  assert.deepEqual(out, ['2024-03-08']);
});

test('requires exactly one date', () => {
  const { io, out, err } = makeIo();
  const code = runCli(['--weekday', 'fri'], io);
  assert.equal(code, 2);
  assert.deepEqual(out, []);
  assert.match(err[0], /exactly one ISO date/);
});

test('requires a weekday option', () => {
  const { io, out, err } = makeIo();
  const code = runCli(['2024-03-01'], io);
  assert.equal(code, 2);
  assert.deepEqual(out, []);
  assert.match(err[0], /Missing --weekday/);
});

test('reports unknown weekday names', () => {
  const { io, out, err } = makeIo();
  const code = runCli(['2024-03-01', '--weekday', 'funday'], io);
  assert.equal(code, 2);
  assert.deepEqual(out, []);
  assert.match(err[0], /Unknown weekday/);
});

test('shows help without an error', () => {
  const { io, out, err } = makeIo();
  const code = runCli(['--help'], io);
  assert.equal(code, 0);
  assert.match(out[0], /Usage: nextday/);
  assert.deepEqual(err, []);
});
