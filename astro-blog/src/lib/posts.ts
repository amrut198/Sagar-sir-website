import { pageDates } from "@/lib/page-dates";
import { existsSync } from "node:fs";
import { marked } from "marked";
import { absoluteUrl } from "@/lib/site-config";
import { isPublished, parseFrontmatter } from "./frontmatter";
import { categoryMr, type Lang } from "./words";

export type Category = { title: string; slug: string };
export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  category: Category;
  author: string;
  date: string;
  iso: string;
  updated: string;
  readTime: string;
  image: string;
  thumb: string;
  thumbSet?: string;
  order: number;
};

const files = import.meta.glob<string>("../posts/*.md", { query: "?raw", import: "default", eager: true });

const all = Object.entries(files).map(([file, raw]) => {
  const { data, body } = parseFrontmatter(raw);
  const time = Date.parse(`${data.date} UTC`);
  if (!data.slug || !data.title || Number.isNaN(time)) throw new Error(`${file}: needs a slug, a title and a date such as "23 December 2026"`);
  const made = (path: string) => existsSync(new URL(`../../public${path}`, import.meta.url)) || existsSync(`astro-blog/public${path}`);
  const thumb = `/blog-thumbs/${data.slug}.webp`;
  const small = `/blog-thumbs/${data.slug}-640.webp`;
  const post: Post = {
    slug: data.slug,
    title: data.title,
    seoTitle: data.seoTitle || data.title,
    excerpt: data.excerpt,
    category: { title: data.category, slug: data.categorySlug },
    author: data.author,
    date: data.date,
    iso: pageDates(`/blogs/${data.slug}`)?.published ?? new Date(time).toISOString(),
    updated: pageDates(`/blogs/${data.slug}`)?.modified ?? new Date(time).toISOString(),
    readTime: data.readTime,
    image: data.image,
    // The cover has words on it and is used for sharing; pages show the photo without words when there is one.
    thumb: made(thumb) ? thumb : data.image,
    thumbSet: made(thumb) && made(small) ? `${small} 640w, ${thumb} 1200w` : undefined,
    order: Number(data.order) || 0,
  };
  return { post, body };
});

const live = all.filter((a) => isPublished(a.post.date));
export const posts: Post[] = live.map((a) => a.post).sort((a, b) => b.iso.localeCompare(a.iso) || a.order - b.order);
export const categories: (Category & { count: number })[] = [...new Map(posts.map((p) => [p.category.slug, p.category])).values()].map((c) => ({ ...c, count: posts.filter((p) => p.category.slug === c.slug).length }));

/* Marathi versions live in posts-mr with the same slug. They are not in the database. A post without one is listed in English. */
const mrFiles = import.meta.glob<string>("../posts-mr/*.md", { query: "?raw", import: "default", eager: true });
const marathi = new Map(Object.values(mrFiles).map((raw) => parseFrontmatter(raw)).map((f) => [f.data.slug, f]));
const mrDate = new Intl.DateTimeFormat("mr-IN-u-nu-latn", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const postsIn = (lang: Lang): Post[] =>
  lang === "en"
    ? posts
    : posts.map((p) => {
        const mr = marathi.get(p.slug)?.data;
        return { ...p, title: mr?.title ?? p.title, excerpt: mr?.excerpt ?? p.excerpt, readTime: mr?.readTime ?? p.readTime, author: p.author === "Team Sagar Babar" ? "टीम सागर बाबर" : p.author, date: mrDate.format(Date.parse(`${p.date} UTC`)).replace(",", ""), category: { ...p.category, title: categoryMr[p.category.slug] ?? p.category.title } };
      });
export const categoriesIn = (lang: Lang) => (lang === "en" ? categories : categories.map((c) => ({ ...c, title: categoryMr[c.slug] ?? c.title })));

const bodies = new Map(live.map((a) => [a.post.slug, a.body.replace(/\r\n/g, "\n")]));
const slugify = (text: string) => text.toLowerCase().replace(/&[a-z]+;|&#\d+;/g, "").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
const decode = (text: string) => text.replace(/&#39;/g, "’").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const plain = (md: string) => md.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").trim();

/* The H1 and the table of contents live in the page itself, so both are removed from the body. */
export function markdownOf(slug: string, lang: Lang = "en") {
  const mr = lang === "mr" ? marathi.get(slug)?.body.replace(/\r\n/g, "\n") : undefined;
  return (mr ?? bodies.get(slug)!)
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/^\s*# .+$/m, "")
    .replace(/## Table of contents[\s\S]*?\n---\n/, "")
    .trim();
}

export function markdownFile(slug: string, lang: Lang) {
  const p = postsIn(lang).find((x) => x.slug === slug)!;
  const w = lang === "mr" ? ["विषय", "लेखन", "प्रकाशित", "पत्ता"] : ["Category", "Author", "Published", "URL"];
  const head = [`# ${p.title}`, "", `> ${p.excerpt}`, "", `**${w[0]}:** ${p.category.title}  `, `**${w[1]}:** ${p.author}  `, `**${w[2]}:** ${p.date} · ${p.readTime}  `, `**${w[3]}:** ${absoluteUrl(`/blogs/${p.slug}`)}`, "", `![${p.title}](${absoluteUrl(p.image)})`, ""].join("\n");
  const body = markdownOf(slug, lang).replace(/\]\((\/[^)]+)\)/g, (_, path) => `](${absoluteUrl(path)})`);
  return `${head}\n${body}\n`;
}

const render = (md: string, idOf: (text: string) => string = slugify) =>
  (marked.parse(md, { gfm: true, async: false }) as string)
    .replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, level, inner) => `<h${level} id="${idOf(inner.replace(/<[^>]+>/g, ""))}">${inner}</h${level}>`)
    .replace(/<p>(<img [^>]*?alt="([^"]*)"[^>]*>)<\/p>/g, (_, img, alt) => `<figure>${img.replace("<img ", '<img loading="lazy" decoding="async" width="1200" height="675" ')}<figcaption>${img.match(/ title="([^"]*)"/)?.[1] ?? alt}</figcaption></figure>`.replace(/ title="[^"]*"/, ""))
    .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');

/* Splits a post into the parts the page lays out: the TL;DR, the text, the questions, and what follows them. */
export function articleOf(slug: string, lang: Lang = "en") {
  const md = markdownOf(slug, lang);
  // The English and the Marathi article can be in the page together, so Marathi headings get their own numbered ids.
  const seen: string[] = [];
  const idOf = lang === "en" ? slugify : (text: string) => {
    const key = decode(text);
    if (!seen.includes(key)) seen.push(key);
    return `mr-${seen.indexOf(key) + 1}`;
  };
  const tldr = md.match(/^\*\*TL;DR:\*\*(.+(?:\n\s*\n- .+(?:\n- .+)*)?)/)?.[1];
  const body = tldr ? md.slice("**TL;DR:**".length + tldr.length).trim() : md;
  const [before, rest = ""] = body.split(/^## FAQs\s*$/m);
  const cut = rest.search(/^## /m);
  const faqMd = cut < 0 ? rest : rest.slice(0, cut);
  const after = cut < 0 ? "" : rest.slice(cut);
  const faqs = faqMd
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const [q, ...a] = block.split("\n");
      const answer = a.join("\n").trim();
      return { q: plain(q), a: plain(answer.replace(/\s+/g, " ")), html: render(answer, idOf) };
    });
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((m) => ({ id: /^FAQs\s*$/.test(m[1]) ? "faqs" : idOf(plain(m[1])), text: decode(plain(m[1])) }));
  return { tldr: tldr ? render(tldr.trim(), idOf) : "", before: render(before, idOf), faqs, after: render(after, idOf), headings };
}
