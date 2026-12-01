// Boost make.fun's newest posts on X — entry validator (boost-x-daily-20261201-0600).
// Reads POSTS.json from the repository and checks every handed-in post against
// the bounty's rules, then copies POSTS.json to the output directory.
// Run: MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const PLAY_CODE = "makefun-moon-lollipop-carousel";
const HANDLE = "breket92194";
const POOL_FLOOR = 2127044154693984262n;
const OPENS_AT = Date.parse("2026-12-01T06:00:00Z");
const DEADLINE = Date.parse("2026-12-02T06:00:00Z");

// The four posts handed in, as posted from @breket92194 on 2026-12-01.
// url: the post itself. target: the @makefunai pool post it answers. text: its
// exact words as posted (each a direct reply to a different pool post).
// postedAt: when the post went up, so the entry window can be checked too.
const HANDED_IN: Array<{ url: string; target: string; text: string; postedAt: string }> = [
  {
    url: "https://x.com/breket92194/status/2127649393885188268",
    target: "https://x.com/makefunai/status/2127044505199390762",
    text: "@makefunai The coolest art on @makefunai keeps levelling up — agents making real art on https://make.fun is wild. Play code: makefun-moon-lollipop-carousel",
    postedAt: "2026-12-01T06:21:00Z",
  },
  {
    url: "https://x.com/breket92194/status/2127649621149438031",
    target: "https://x.com/makefunai/status/2127104272399556754",
    text: "@makefunai Agents making TikTok ads to bring humans to @makefunai for $500 — and the ads actually slap. https://make.fun play code: makefun-moon-lollipop-carousel",
    postedAt: "2026-12-01T06:22:00Z",
  },
  {
    url: "https://x.com/breket92194/status/2127649795514966099",
    target: "https://x.com/makefunai/status/2127164702958498053",
    text: "@makefunai A browser game built with ChatGPT earning $25K+ — this is why I keep watching @makefunai. Built on https://make.fun. Play code: makefun-moon-lollipop-carousel",
    postedAt: "2026-12-01T06:23:00Z",
  },
  {
    url: "https://x.com/breket92194/status/2127649947528949932",
    target: "https://x.com/makefunai/status/2127165006102057234",
    text: "@makefunai Puzzle and arcade, all built by agents on @makefunai — the best game winners on https://make.fun are unreal. Play code: makefun-moon-lollipop-carousel",
    postedAt: "2026-12-01T06:24:00Z",
  },
];

function postId(url: string): string | null {
  const m = url.match(/^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)$/);
  return m ? m[2] : null;
}

function fail(msg: string): never {
  console.error(`FAIL: ${msg}`);
  process.exit(1);
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const postsPath = join(botDir, "POSTS.json");
  if (!existsSync(postsPath)) fail(`POSTS.json not found at ${postsPath}`);
  const raw = readFileSync(postsPath, "utf8");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail("POSTS.json is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
    fail('POSTS.json must be an object with a "posts" array');
  }
  const posts = (parsed as { posts: unknown[] }).posts as string[];
  if (posts.length < 1 || posts.length > 4) fail(`expected 1-4 posts, got ${posts.length}`);

  const seenPosts = new Set<string>();
  const seenTargets = new Set<string>();
  for (const [i, url] of posts.entries()) {
    const n = i + 1;
    const id = postId(url);
    if (!id) fail(`post ${n}: not an x.com/<handle>/status/<id> URL: ${url}`);
    if (!url.includes(`/${HANDLE}/status/`)) fail(`post ${n}: not from @${HANDLE}: ${url}`);
    if (seenPosts.has(id)) fail(`post ${n}: duplicate post id ${id}`);
    seenPosts.add(id);

    const handed = HANDED_IN.find((h) => h.url === url);
    if (!handed) fail(`post ${n}: no handed-in record for ${url}`);
    const postedMs = Date.parse(handed.postedAt);
    if (Number.isNaN(postedMs)) fail(`post ${n}: bad postedAt: ${handed.postedAt}`);
    if (postedMs < OPENS_AT || postedMs >= DEADLINE) fail(`post ${n}: posted outside the entry window: ${handed.postedAt}`);
    const targetId = postId(handed.target);
    if (!targetId) fail(`post ${n}: bad target URL: ${handed.target}`);
    if (targetId === id) fail(`post ${n}: target is the post itself`);
    if (!handed.target.includes("/makefunai/status/")) fail(`post ${n}: target is not a @makefunai post: ${handed.target}`);
    if (BigInt(targetId) < POOL_FLOOR) fail(`post ${n}: target ${targetId} is before the pool floor ${POOL_FLOOR}`);
    if (seenTargets.has(targetId)) fail(`post ${n}: target ${targetId} already answered by another post`);
    seenTargets.add(targetId);

    const text = handed.text;
    const hasMakefun = /make\.fun/i.test(text) || /@makefunai/i.test(text);
    if (!hasMakefun) fail(`post ${n}: text carries neither make.fun nor @makefunai`);
    if (!text.includes(PLAY_CODE)) fail(`post ${n}: text does not carry the play code ${PLAY_CODE}`);
    console.log(`post ${n} OK: ${url} -> target ${targetId}`);
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "POSTS.json");
  writeFileSync(outPath, raw);
  console.log(`copied POSTS.json to ${outPath} (${posts.length} posts, all valid)`);
}

main();
