import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (!Array.isArray(parsed.posts) || parsed.posts.length > 4) {
  throw new Error("POSTS.json needs a posts list of at most four URLs");
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
console.log(`POSTS.json with ${parsed.posts.length} post(s) copied to ${outputDir}`);
