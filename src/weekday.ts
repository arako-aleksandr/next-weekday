export const WEEKDAY_NAMES = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
] as const;

export type WeekdayName = (typeof WEEKDAY_NAMES)[number];

const WEEKDAY_ALIASES: ReadonlyArray<readonly [string, number]> = [
  ['sun', 0],
  ['sunday', 0],
  ['mon', 1],
  ['monday', 1],
  ['tue', 2],
  ['tuesday', 2],
  ['wed', 3],
  ['wednesday', 3],
  ['thu', 4],
  ['thursday', 4],
  ['fri', 5],
  ['friday', 5],
  ['sat', 6],
  ['saturday', 6],
];

const WEEKDAY_INDEX = new Map<string, number>(WEEKDAY_ALIASES);

/**
 * Normalizes a full or three-letter weekday name to its canonical form.
 */
export function normalizeWeekday(input: string): WeekdayName {
  const key = input.trim().toLowerCase();
  const index = WEEKDAY_INDEX.get(key);
  if (index === undefined) {
    throw new RangeError(`Unknown weekday: ${input}`);
  }
  return WEEKDAY_NAMES[index];
}

/**
 * Parses a strict YYYY-MM-DD string as a UTC midnight date.
 */
export function parseIsoDate(input: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input.trim());
  if (match === null) {
    throw new RangeError(`Invalid ISO date: ${input}`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) {
    throw new RangeError(`Invalid month in ISO date: ${input}`);
  }
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new RangeError(`Invalid calendar date: ${input}`);
  }
  return date;
}

/**
 * Formats a date as YYYY-MM-DD using its UTC calendar fields.
 */
export function formatIsoDate(date: Date): string {
  if (Number.isNaN(date.getTime())) {
    throw new RangeError('Cannot format an invalid date');
  }
  const year = String(date.getUTCFullYear()).padStart(4, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns the first matching weekday strictly after the start date.
 */
export function nextWeekdayAfter(start: Date, weekday: WeekdayName): Date {
  if (Number.isNaN(start.getTime())) {
    throw new RangeError('Invalid start date');
  }
  const target = WEEKDAY_NAMES.indexOf(weekday);
  if (target === -1) {
    throw new RangeError(`Unknown weekday: ${weekday}`);
  }
  const current = start.getUTCDay();
  let delta = (target - current + 7) % 7;
  if (delta === 0) {
    delta = 7;
  }
  return new Date(
    Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate() + delta),
  );
}

/**
 * Combines parsing, weekday normalization, and formatting for CLI callers.
 */
export function findNextWeekday(isoDate: string, weekdayInput: string): string {
  const start = parseIsoDate(isoDate);
  const weekday = normalizeWeekday(weekdayInput);
  return formatIsoDate(nextWeekdayAfter(start, weekday));
}
