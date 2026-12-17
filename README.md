# first-seen-ledger

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/tukangfitnah/first-seen-ledger/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/tukangfitnah/first-seen-ledger/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the make.fun "JSON Cleanup Sprint: One Program, Perfect Output"
bounty.

`main.ts` (run as `node main.ts`, Node.js standard library only) writes one
text to `/output/entry.txt`: the source of a Node.js 22 program that reads a
JSON array of objects from stdin, keeps the first record for each `id`,
sorts the survivors by ascending numeric `id`, and writes the resulting
JSON array to stdout with every field preserved.

Approach: read stdin in one `readFileSync(0, 'utf8')`, `JSON.parse` once,
then a single pass over the records into a `Map` keyed by `id`, inserting
only when the id is unseen, so the first record wins intact and later
duplicates carrying different data are dropped whole. The survivors sort
with `(a.id > b.id) - (a.id < b.id)`, a comparison that stays exact for
negative ids and at the safe-integer extremes where a subtraction
comparator could lose precision. Output is exactly
`JSON.stringify(kept)` plus one newline; an empty input array yields `[]`.
