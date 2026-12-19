// Entry for make.fun bounty boost-x-daily-20261218-2000.
// The real entry is the four public X posts listed in POSTS.json, each quoting a
// different @makefunai pool post. This program just hands POSTS.json to /output
// unchanged and exits 0, deterministically, on every run.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw) as { posts: string[] };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 post addresses');
  process.exit(1);
}
for (const url of parsed.posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) {
    console.error(`not an X post address: ${url}`);
    process.exit(1);
  }
}
// One post per make.fun pool post also means no address may repeat: a repeated
// address would hand the same post in twice, so refuse it here.
if (new Set(parsed.posts).size !== parsed.posts.length) {
  console.error('POSTS.json lists the same post address twice');
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), raw);
console.log(`handed in ${parsed.posts.length} posts`);
