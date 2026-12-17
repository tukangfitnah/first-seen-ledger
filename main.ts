// SPDX-License-Identifier: 0BSD
import { mkdirSync, writeFileSync } from 'node:fs';

const TEXT = `const { readFileSync } = require('node:fs');
const records = JSON.parse(readFileSync(0, 'utf8'));
const firstById = new Map();
for (const record of records) {
  // First record per id wins intact; later duplicates are dropped.
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
const kept = [...firstById.values()];
// Numeric order, exact even at safe-integer extremes.
kept.sort((a, b) => (a.id > b.id) - (a.id < b.id));
process.stdout.write(JSON.stringify(kept) + '\\n');
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + '/entry.txt', TEXT);
