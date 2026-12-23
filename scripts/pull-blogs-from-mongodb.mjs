// Writes every post in MongoDB back to astro-blog/src/posts/*.md, so the build shows what the database has.
//   npm run blog:pull                 --dry-run lists changes, --prune also deletes local files that are not in the database
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { FIELDS, POSTS_DIR, fail, parseArgs, parseFrontmatter, withPosts } from "./blog-db.mjs";

const quote = (v) => `"${String(v ?? "").replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.uri) return console.log("No database settings, so the blog builds from the local Markdown files.");
  const docs = await withPosts(args, (col) => col.find({}).sort({ order: 1, slug: 1 }).toArray());

  const bad = docs.filter((d) => !/^[a-z0-9-]+$/.test(d.slug ?? "") || !d.title || !d.content);
  if (bad.length) throw new Error(`${bad.length} document(s) have no title or content, or an invalid slug`);

  const fileBySlug = new Map(readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md")).map((f) => [parseFrontmatter(readFileSync(join(POSTS_DIR, f), "utf8")).data.slug, f]));
  let written = 0;
  for (const doc of docs) {
    const file = join(POSTS_DIR, fileBySlug.get(doc.slug) ?? `${doc.slug}.md`);
    const md = `---\n${FIELDS.map((f) => `${f}: ${quote(doc[f])}`).join("\n")}\n---\n${doc.content.replace(/\r\n/g, "\n")}`;
    if (existsSync(file) && readFileSync(file, "utf8").replace(/\r\n/g, "\n") === md) continue;
    if (!args["dry-run"]) writeFileSync(file, md);
    written++;
    console.log(`  ${doc.slug}`);
  }
  const inDb = new Set(docs.map((d) => d.slug));
  const localOnly = [...fileBySlug].filter(([slug]) => !inDb.has(slug));
  if (args.prune && !args["dry-run"]) localOnly.forEach(([, file]) => rmSync(join(POSTS_DIR, file)));
  console.log(`${docs.length} posts in the database, ${written} file(s) changed, ${localOnly.length} local post(s) not in the database${args.prune ? " (removed)" : ""}.`);
}

main().catch(fail("Pull"));
