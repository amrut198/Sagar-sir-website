// Shared by the push, pull and delete scripts.
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const POSTS_DIR = join(fileURLToPath(new URL("..", import.meta.url)), "astro-blog", "src", "posts");
export const FIELDS = ["title", "seoTitle", "excerpt", "slug", "category", "categorySlug", "author", "date", "readTime", "image", "order"];

try {
  process.loadEnvFile(join(POSTS_DIR, "..", "..", "..", ".env.local"));
} catch {}

export function parseArgs(argv) {
  const { MONGODB_URI, MONGO_USERNAME, MONGO_PASSWORD, MONGO_HOST, MONGO_PORT, MONGODB_DB } = process.env;
  const parts = MONGO_USERNAME && MONGO_PASSWORD && MONGO_HOST;
  const args = {
    uri: MONGODB_URI || (parts ? `mongodb://${encodeURIComponent(MONGO_USERNAME)}:${encodeURIComponent(MONGO_PASSWORD)}@${MONGO_HOST}:${MONGO_PORT || 27017}/?authSource=admin` : ""),
    db: MONGODB_DB || "sagarbabar",
    collection: "blog_posts",
    slugs: [],
  };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--db") args.db = argv[++i];
    else if (argv[i] === "--collection") args.collection = argv[++i];
    else if (argv[i] === "--slugs") args.slugs = argv[++i].split(",").map((s) => s.trim()).filter(Boolean);
    else if (argv[i].startsWith("--")) args[argv[i].slice(2)] = true;
  }
  return args;
}

// Mirrors astro-blog/src/lib/frontmatter.ts.
export function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    let value = line.slice(idx + 1).trim();
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    data[line.slice(0, idx).trim()] = value;
  }
  return { data, body: match[2] };
}

export async function withPosts(args, run) {
  const { MongoClient } = await import("mongodb");
  const client = new MongoClient(args.uri, { serverSelectionTimeoutMS: 10000 });
  try {
    await client.connect();
    return await run(client.db(args.db).collection(args.collection));
  } finally {
    await client.close();
  }
}

export function fail(label) {
  return (err) => {
    // Driver errors can quote the connection string, so credentials are masked.
    console.error(`${label} failed: ${String(err.message).replace(/\/\/[^@\s]+@/g, "//***@")}`);
    process.exit(1);
  };
}
