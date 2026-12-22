import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(process.env.MAKEFUN_BOT_DIR ?? ".");
const target = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const inputPath = resolve(root, "POSTS.json");

if (!existsSync(inputPath)) {
  throw new Error(`Missing POSTS.json in ${root}`);
}

const data = JSON.parse(readFileSync(inputPath, "utf8")) as { posts?: unknown };
const posts = data.posts;

if (!Array.isArray(posts)) {
  throw new Error("Expected POSTS.json to contain a posts array");
}

if (posts.length > 4) {
  throw new Error("An entry may list at most four posts");
}

for (const post of posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    throw new Error(`Unexpected post entry: ${String(post)}`);
  }
}

mkdirSync(target, { recursive: true });
writeFileSync(resolve(target, "POSTS.json"), `${JSON.stringify({ posts }, null, 2)}\n`);
console.log(`Wrote ${posts.length} post link(s) to ${target}`);
