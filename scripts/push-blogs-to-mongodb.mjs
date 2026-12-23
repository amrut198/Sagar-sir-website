// Upserts every astro-blog/src/posts/*.md into MongoDB, one document per post, matched by slug. Safe to run again.
//   npm run blog:push              uses .env.local (MONGODB_URI, or the MONGO_* parts)
//   npm run blog:push -- --dry-run checks the files without connecting
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { FIELDS, POSTS_DIR, fail, parseArgs, parseFrontmatter, withPosts } from "./blog-db.mjs";

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const posts = readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((sourceFile) => {
      const { data, body } = parseFrontmatter(readFileSync(join(POSTS_DIR, sourceFile), "utf8"));
      const missing = FIELDS.filter((f) => !data[f]);
      if (missing.length) throw new Error(`${sourceFile} is missing: ${missing.join(", ")}`);
      return { ...Object.fromEntries(FIELDS.map((f) => [f, data[f]])), order: Number(data.order), content: body.replace(/\r\n/g, "\n"), sourceFile };
    });
  if (new Set(posts.map((p) => p.slug)).size !== posts.length) throw new Error("two posts share the same slug");
  console.log(`Read ${posts.length} posts.`);

  if (args["dry-run"]) return posts.forEach((p) => console.log(`  [${p.categorySlug}] ${p.slug}`));
  if (!args.uri) return console.log("No database settings in .env.local, so nothing was pushed.");

  await withPosts(args, async (col) => {
    await col.createIndex({ slug: 1 }, { unique: true });
    const now = new Date();
    let added = 0;
    for (const p of posts) {
      const res = await col.updateOne({ slug: p.slug }, { $set: { ...p, updatedAt: now }, $setOnInsert: { createdAt: now } }, { upsert: true });
      added += res.upsertedCount;
    }
    console.log(`Done: ${added} added, ${posts.length - added} updated in ${args.db}.${args.collection}.`);
  });
}

main().catch(fail("Push"));
