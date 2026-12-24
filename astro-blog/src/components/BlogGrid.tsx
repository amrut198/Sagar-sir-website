import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import type { Category, Post } from "@blog/lib/posts";

const PAGE_SIZE = 12;
const initials = (name: string) => name.replace(/^Team /, "").split(" ").map((w) => w[0]).join("").slice(0, 2);

function Byline({ p }: { p: Post }) {
  return (
    <span className="mt-auto flex items-center justify-between gap-3 pt-6">
      <span className="flex items-center gap-2.5 text-sm text-mist"><span aria-hidden className="grid size-8 place-items-center rounded-full bg-crimson text-xs font-bold text-white">{initials(p.author)}</span> {p.author}</span>
      <span className="flex items-center gap-1 text-sm font-semibold text-crimson-2">Read <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
    </span>
  );
}

const Tag = ({ p }: { p: Post }) => (
  <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-mist"><span className="font-semibold text-crimson-2">{p.category.title}</span> {p.date}</span>
);

/* A wide card for the newest post, then topic tabs with counts, search, and bordered cards. */
export default function BlogGrid({ posts, categories }: { posts: Post[]; categories: (Category & { count: number })[] }) {
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const found = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return posts.filter((p) => (topic === "all" || p.category.slug === topic) && terms.every((t) => `${p.title} ${p.excerpt} ${p.category.title}`.toLowerCase().includes(t)));
  }, [posts, query, topic]);

  const filtering = topic !== "all" || query.trim() !== "";
  const lead = posts[0];
  const cards = filtering ? found : found.filter((p) => p !== lead);
  const pages = Math.max(1, Math.ceil(cards.length / PAGE_SIZE));
  const now = Math.min(page, pages);
  const choose = (slug: string) => {
    setTopic(slug);
    setPage(1);
  };
  const arrow = "grid size-11 place-items-center rounded-full border border-veil/25 text-bone hover:border-bone disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="gutter">
      <a href={`/blogs/${lead.slug}`} className="group grid overflow-hidden rounded-2xl border border-veil/15 bg-ink-2 transition-colors hover:border-veil/40 lg:grid-cols-2">
        <span className="block overflow-hidden"><img src={lead.thumb} srcSet={lead.thumbSet} sizes="(max-width: 1024px) 80vw, 60vw" alt={`Cover photo of the article: ${lead.title}`} width={1200} height={675} fetchPriority="high" className="aspect-video size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" /></span>
        <span className="flex flex-col p-6 sm:p-9">
          <Tag p={lead} />
          <span className="mt-4 block font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[0.95] tracking-wide text-bone transition-colors group-hover:text-crimson-2">{lead.title}</span>
          <span className="mt-4 block text-base leading-relaxed text-mist">{lead.excerpt}</span>
          <Byline p={lead} />
        </span>
      </a>

      <div className="mt-10 flex flex-col gap-4 border-b border-veil/15 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-2 flex flex-wrap" role="group" aria-label="Topics">
          {[{ title: "All", slug: "all", count: posts.length }, ...categories].map((c) => (
            <button key={c.slug} type="button" aria-pressed={topic === c.slug} onClick={() => choose(c.slug)} className={`min-h-11 px-3 text-base font-semibold transition-colors ${topic === c.slug ? "text-crimson-2" : "text-bone hover:text-crimson-2"}`}>
              {c.title} <span className="ml-0.5 text-sm font-normal text-mist">{c.count}</span>
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:max-w-xs">
          <span className="sr-only">Search articles</span>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mist" />
          <input type="search" value={query} placeholder="Search articles" autoComplete="off" onKeyDown={(e) => e.key === "Escape" && setQuery("")} onChange={(e) => { setQuery(e.target.value); setPage(1); }} className="min-h-11 w-full rounded-full border border-veil/25 bg-ink-2 pl-11 pr-4 text-base text-bone placeholder:text-mist focus:border-crimson-2 focus:outline-none" />
        </label>
      </div>
      <p role="status" aria-live="polite" className="sr-only">{filtering ? `${found.length} ${found.length === 1 ? "article" : "articles"} found` : ""}</p>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.slice((now - 1) * PAGE_SIZE, now * PAGE_SIZE).map((p) => (
          <li key={p.slug}>
            <a href={`/blogs/${p.slug}`} className="group flex h-full flex-col rounded-2xl border border-veil/15 bg-ink-2 p-4 transition-colors hover:border-veil/40 sm:p-5">
              <span className="block overflow-hidden rounded-lg"><img src={p.thumb} srcSet={p.thumbSet} sizes="(max-width: 640px) 80vw, 30vw" alt={`Cover photo of the article: ${p.title}`} width={1200} height={675} loading="lazy" decoding="async" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></span>
              <span className="mt-5 block"><Tag p={p} /></span>
              <span className="mt-2.5 block text-lg font-semibold leading-snug text-bone transition-colors group-hover:text-crimson-2">{p.title}</span>
              <span className="mt-2.5 line-clamp-3 text-base leading-relaxed text-mist">{p.excerpt}</span>
              <Byline p={p} />
            </a>
          </li>
        ))}
      </ul>

      {found.length === 0 && (
        <div className="py-14">
          <p className="text-lg font-semibold text-bone">No articles found</p>
          <p className="mt-1 text-base text-mist">Try a shorter word, or choose another topic.</p>
          <button type="button" onClick={() => { setQuery(""); choose("all"); }} className="mt-5 min-h-11 rounded-full bg-crimson px-6 text-sm font-bold text-white hover:bg-blaze-deep">Show all articles</button>
        </div>
      )}

      {pages > 1 && (
        <nav aria-label="Pages" className="mt-12 flex justify-center gap-2">
          <button type="button" aria-label="Previous page" disabled={now === 1} onClick={() => setPage(now - 1)} className={arrow}><ChevronLeft className="size-4" aria-hidden /></button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" aria-current={n === now ? "page" : undefined} onClick={() => setPage(n)} className={`size-11 rounded-full border text-sm font-semibold ${n === now ? "border-crimson bg-crimson text-white" : "border-veil/25 text-bone hover:border-bone"}`}>{n}</button>
          ))}
          <button type="button" aria-label="Next page" disabled={now === pages} onClick={() => setPage(now + 1)} className={arrow}><ChevronRight className="size-4" aria-hidden /></button>
        </nav>
      )}
    </div>
  );
}
