import { blogPosts } from "@/lib/blog-posts";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

export const dynamic = "force-static";

type FeedItem = { title: string; path: string; description: string; published: string };

const items: FeedItem[] = blogPosts;

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

function itemXml(item: FeedItem) {
  const url = `${SITE_URL}${item.path}`;
  return `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>${new Date(item.published).toUTCString()}</pubDate>
    </item>`;
}

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}: Marathi business lessons</title>
    <link>${SITE_URL}</link>
    <description>Blog posts and podcast episodes from Sagar Babar on starting and growing a business in Maharashtra.</description>
    <language>en-IN</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items.map(itemXml).join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
