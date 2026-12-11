// Validates and normalizes POSTS.json for the Boost-X daily entry.
// Deterministic, stdlib-only, no network. Placeholder entries are kept
// as-is (clearly marked) until real post URLs replace them; real X post
// URLs are canonicalized to https://x.com/<handle>/status/<id>.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data: unknown = JSON.parse(raw);

if (typeof data !== "object" || data === null || !("posts" in data)) {
  throw new Error('POSTS.json must be an object like {"posts": [...]}');
}
const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json posts must be a list of 1 to 4 entries");
}

const urlPattern =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(?:[/?#].*)?$/;

function normalize(entry: unknown, index: number): string {
  if (typeof entry !== "string") {
    throw new Error(`posts[${index}] must be a string`);
  }
  const trimmed = entry.trim();
  if (trimmed.startsWith("PLACEHOLDER")) {
    // Canonical placeholder form: single dashes, no stray whitespace.
    return trimmed.replace(/\s+/g, "-");
  }
  const match = urlPattern.exec(trimmed);
  if (match === null) {
    throw new Error(`posts[${index}] is not an X post URL: ${trimmed}`);
  }
  const handle = match[1].toLowerCase();
  const id = match[2].replace(/^0+(?=\d)/, "");
  return `https://x.com/${handle}/status/${id}`;
}

const normalized: string[] = [];
for (let i = 0; i < posts.length; i += 1) {
  const value = normalize(posts[i], i);
  if (!normalized.includes(value)) {
    normalized.push(value);
  }
}

const output = JSON.stringify({ posts: normalized }, null, 2) + "\n";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), output, "utf8");
process.stdout.write(output);
