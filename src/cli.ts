import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';

import { findNextWeekday } from './weekday.ts';

const USAGE = `Usage: nextday <YYYY-MM-DD> --weekday <name>

Options:
  -w, --weekday <name>  Weekday to find (full name or three-letter abbreviation)
  -h, --help            Show this message

Example:
  nextday 2024-03-01 --weekday fri
`;

export interface CliIo {
  out: (text: string) => void;
  err: (text: string) => void;
}

const defaultIo: CliIo = {
  out: (text) => process.stdout.write(`${text}\n`),
  err: (text) => process.stderr.write(`${text}\n`),
};

/**
 * Runs the command with explicit arguments and output sinks.
 */
export function runCli(argv: string[], io: CliIo = defaultIo): number {
  if (argv.includes('--help') || argv.includes('-h')) {
    io.out(USAGE);
    return 0;
  }

  try {
    const { values, positionals } = parseArgs({
      args: argv,
      options: {
        weekday: { type: 'string', short: 'w' },
        help: { type: 'boolean', short: 'h' },
      },
      allowPositionals: true,
      strict: true,
    });

    if (values.help === true) {
      io.out(USAGE);
      return 0;
    }

    if (positionals.length !== 1) {
      io.err('Expected exactly one ISO date.');
      io.err(USAGE);
      return 2;
    }

    if (typeof values.weekday !== 'string') {
      io.err('Missing --weekday option.');
      io.err(USAGE);
      return 2;
    }

    io.out(findNextWeekday(positionals[0], values.weekday));
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    io.err(message);
    return 2;
  }
}

if (process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = runCli(process.argv.slice(2));
}
