// Deepwater Drifter — entrypoint. Wires the vendored make.fun replay shim to the
// strategy in strategy.ts. Run by the grader as `node main.ts`; reads batches on stdin,
// writes one reply per batch on stdout. Deterministic, no network, no environment.

import { runBot } from './vendor/makefun-bot.ts';
import { onBatch } from './strategy.ts';

await runBot({ onBatch });
