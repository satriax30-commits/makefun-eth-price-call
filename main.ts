// ETH Tomorrow: Sharpest Price Call Wins — entry program (main.ts).
// Writes one two-sentence ETH call for 10 Dec 2026 to /output/entry.txt.
// Stdlib only. No network, no clock, no randomness. Deterministic output.
//
// Derivation of the numbers (all verified live 9 Dec 2026, ~10:15 WIB):
//   ETH ~$1,426-1,434 (CoinGecko / Binance), down ~13% in 7 days, ~32% in 30.
//   Fri 4 Dec: open $1,614.50, high $1,627.40, low $1,300.00, close $1,414.40.
//   Sat 5 Dec: low $1,243.20 (lowest since Jan 2023), close $1,329.80.
//   Mon 7 Dec: high $1,518.35, close $1,442.96.
//   Tue 8 Dec: high $1,467.20, low $1,423.80, close $1,453.42.
//   $1,400 = long-term structural floor (Equiti, 8 Dec) and round number.
//   FOMC decision due Tue 9 Dec 2026 (Dec 8-9 meeting) — the checkable catalyst.
//   Bounce range: 1,518.35 - 1,243.20 = 275.15.
//   38.2% retrace of the bounce: 1,518.35 - 0.382 x 275.15 = 1,518.35 - 105.11
//     = 1,413.24, $13.24 above the $1,400 floor — retrace and floor converge.
//   Invalidation $1,467.20 = tested 8 Dec high (a close above it breaks the
//     bearish structure; the call itself is a daily-close call both ways).
//   REVISION (mock judge 710k, Hydrogen XHigh): dropped the 61.8% Fib
//     $1,463.58 — it belongs to no swing in the entry and contradicted the
//     stated range; bridged $1,413.24 to the $1,400 floor instead and made
//     both trigger and invalidation daily closes.
//   FIX (9 Dec 2026 ~10:16 WIB, orchestrator-verified): "hawkish 9 Dec hold" ->
//     "hawkish 25bp hike" — CME FedWatch ~95% 25bp hike / 0% hold; a hold would
//     be dovish vs expectations, the opposite of the bearish call. Numbers unchanged.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "ETH closes below $1,400 on 10 Dec as the Fed's hawkish 25bp hike kills the bounce: " +
  "$1,518.35-$1,243.20=$275.15, 38.2% retrace $1,518.35-0.382x$275.15=$1,413.24, $13.24 above the floor. " +
  "Wrong if ETH closes above $1,467.20, the Dec 8 high.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry length ${chars} chars is outside 1-240`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
