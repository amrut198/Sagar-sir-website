// Deletes posts from MongoDB by slug. Without --confirm it only lists them.
//   npm run blog:delete -- --slugs one-slug,another-slug --confirm
import { fail, parseArgs, withPosts } from "./blog-db.mjs";

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.uri || !args.slugs.length) return console.log("Needs database settings in .env.local and --slugs one,two.");
  await withPosts(args, async (col) => {
    const query = { slug: { $in: args.slugs } };
    const found = await col.find(query, { projection: { slug: 1 } }).toArray();
    found.forEach((d) => console.log(`  ${d.slug}`));
    if (!args.confirm) return console.log("Nothing deleted. Add --confirm to delete these.");
    console.log(`Deleted ${(await col.deleteMany(query)).deletedCount} post(s).`);
  });
}

main().catch(fail("Delete"));
