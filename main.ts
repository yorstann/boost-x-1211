// Boost X Dec 11 — entrypoint for make.fun bounty boost-x-daily-20261211-2000.
//
// What this program does is small on purpose: the entry is the four quote
// posts on X, not the code. All this file does is check POSTS.json is a sane
// list of post addresses and copy it, byte for byte, into the output
// directory, then prove the copy matches with a SHA-256 digest.
//
// Node 22, standard library only. No network, no dependencies, no secrets.
//
// Run locally the same way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts the repo at /bot and wants output at /output. Locally
// the two env vars stand in for those paths.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// An X post address looks like https://x.com/<handle>/status/<digits>.
// twitter.com and the mobile/www variants resolve to the same post, so they
// count too. Anything else is not a post address.
const POST_ADDRESS =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[?#].*)?$/;

function die(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function loadPostList() {
  let raw;
  try {
    raw = readFileSync(join(BOT_DIR, "POSTS.json"));
  } catch {
    die(`cannot read POSTS.json in ${BOT_DIR}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    die("POSTS.json is not valid JSON");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    die('POSTS.json must be an object shaped like {"posts": [...]}');
  }
  const posts = parsed.posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    die('"posts" must hold between 1 and 4 post addresses');
  }
  return { raw, posts };
}

function checkPosts(posts) {
  const ids = new Set();
  const handles = new Set();
  for (const address of posts) {
    if (typeof address !== "string") {
      die(`post address is not a string: ${String(address)}`);
    }
    const match = address.match(POST_ADDRESS);
    if (!match) die(`not an X post address: ${address}`);
    handles.add(match[1].toLowerCase());
    if (ids.has(match[2])) die(`post listed twice: ${address}`);
    ids.add(match[2]);
  }
  if (handles.size !== 1) {
    die("all posts must come from one X account");
  }
}

function clearOutputDir() {
  // The grader's /output is a mount we must not remove or rename, so only
  // its contents are cleared, never the directory itself.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const entry of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, entry), { recursive: true, force: true });
  }
}

function main() {
  const { raw, posts } = loadPostList();
  checkPosts(posts);
  clearOutputDir();
  const destination = join(OUTPUT_DIR, "POSTS.json");
  writeFileSync(destination, raw);
  const copied = readFileSync(destination);
  if (copied.length !== raw.length) {
    die(`the copied POSTS.json is ${copied.length} bytes, expected ${raw.length}`);
  }
  if (sha256(copied) !== sha256(raw)) {
    die("the copied POSTS.json does not match the original");
  }
  const ids = posts.map((address) => address.match(POST_ADDRESS)[2]);
  console.log(`main.ts: copied ${posts.length} post addresses to ${destination}`);
  console.log(`main.ts: posts ${ids.join(", ")}`);
  console.log(`main.ts: sha256 ${sha256(raw)}`);
}

main();
