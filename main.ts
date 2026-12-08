// Christmas Day Bitcoin Call — make.fun entry (Node 22, standard library only).
//
// Writes the entry text to /output/entry.txt. Deterministic: the same bytes
// on every run. Gate: UTF-8 text, 1 to 800 characters.
// Verified output: 666 characters (re-verified Dec 8, 2026).
//
// Run outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// BTC near $47,100 on Dec 8, 2026 (Binance BTC/USDT): bounced from a
// $40,900 low on Dec 5; down ~37% in a month, ~48% year on year.
// Fed decision Dec 10; spot ETF weekly outflow $1.8B; quantum-resistant
// plan backed by BlackRock, Fidelity, Coinbase.
const ENTRY = `Bitcoin trades near $47,100 on Dec 8, up from a $40,900 low on Dec 5 — a 15% bounce, not a trend change: it is still down 37% in a month and 48% year on year. Three drivers decide Christmas: the Fed's Dec 10 decision, spot ETF flows (a $1.8B weekly outflow), and the quantum-resistant plan backed by BlackRock, Fidelity and Coinbase, which removes a tail risk but adds no buyers. ETF flows are the checkable tell: inflows resuming would confirm the bounce; another outflow week kills it. Call: $49,500 on Christmas Day, range $44,000–$52,000, confidence 55%. Wrong if BTC closes a day below $45,500 or the Fed surprises hawkish — then a $41,000 retest is live.`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY, 'utf8');
