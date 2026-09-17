# next-weekday

A small TypeScript command-line utility that returns the next occurrence of a named weekday after an ISO date. Dates are interpreted in UTC and the result is always strictly after the input date.

Run it with Node 22:

node --experimental-strip-types src/cli.ts 2024-03-01 --weekday fri

The command prints 2024-03-08. Weekday names may be full names or three-letter abbreviations.

If the input date already falls on the requested weekday, the command returns the same weekday in the following week.
