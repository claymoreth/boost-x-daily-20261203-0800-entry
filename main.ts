// Entry program for the make.fun bounty boost-x-daily-20261203-0800 (Node 22,
// standard library only). The entry is the posts themselves: up to 4 posts of
// my own on X, each quoting or replying directly to a different newest post of
// @makefunai, from the public account @claymorely, with make.fun (or @makefunai)
// and the play code makefun-ferry-sock-palm in each one's own words. This
// program only hands in their addresses: it copies POSTS.json from the
// repository root to the output directory and exits 0. Nothing it writes is
// scored; the house reads POSTS.json from the repository and the posts from X.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
