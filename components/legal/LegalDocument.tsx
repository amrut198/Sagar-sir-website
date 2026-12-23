// Legal / policy page layout, cloned from hostcloud.in's legal-document: hero, sticky
// "On this page" contents and a block renderer. Colours follow THEME.md tokens.
import { Fragment, type ReactNode } from "react";
import Link from "@/components/shared/SiteLink";
import { ChevronDown, ShieldCheck } from "lucide-react";
import type { LegalBlock, LegalDoc } from "@/lib/legal/types";
import { legalDocs } from "@/lib/legal";
import SeriesRoot from "@/components/home/SeriesRoot";

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\*[^*\s][^*]*\*|`[^`]+`|\bcourse\.sagarbabar\.com\b|\bcontact@sagarbabar\.com\b)/g;
const LINK_CLASS =
  "font-medium text-bone underline decoration-crimson-2/60 underline-offset-4 transition-colors hover:text-crimson-2";

function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-bone">
              <Inline text={part.slice(2, -2)} />
            </strong>
          );
        }
        if (part === "contact@sagarbabar.com") {
          return (
            <a key={i} href={`mailto:${part}`} className={LINK_CLASS}>
              {part}
            </a>
          );
        }
        if (part === "course.sagarbabar.com") {
          return (
            <a key={i} href="https://course.sagarbabar.com" target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
              {part}
            </a>
          );
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const cls = LINK_CLASS;
          return href.startsWith("/") ? (
            <Link key={i} href={href} className={cls}>
              {label}
            </Link>
          ) : (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={cls}
            >
              {label}
            </a>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={i}
              className="rounded bg-veil/[0.06] px-1.5 py-0.5 text-[0.9em] text-bone"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
          return (
            <em key={i} className="italic">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "h3":
      return (
        <h3 className="mt-7 text-lg font-semibold text-bone">
          <Inline text={block.text} />
        </h3>
      );
    case "p":
      return (
        <p className="mt-4 text-base leading-relaxed text-mist">
          <Inline text={block.text} />
        </p>
      );
    case "note":
      return (
        <p className="mt-4 rounded-xl border-l-2 border-crimson-2 bg-veil/[0.04] px-4 py-3 text-base leading-relaxed text-bone/85">
          <Inline text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="mt-4 space-y-2.5">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-base leading-relaxed text-mist"
            >
              <span
                aria-hidden
                className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-crimson-2"
              />
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-4 space-y-2.5">
          {block.items.map((item, i) => (
            <li
              key={item}
              className="flex gap-3 text-base leading-relaxed text-mist"
            >
              <span className="min-w-5 font-semibold text-crimson-2">
                {i + 1}.
              </span>
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="mt-5 overflow-x-auto rounded-xl border border-veil/10">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead className="bg-veil/[0.04]">
              <tr>
                {block.head.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-4 py-3 font-semibold text-bone"
                  >
                    <Inline text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-veil/10">
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className="px-4 py-3 align-top leading-relaxed text-mist"
                    >
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function Contents({ doc }: { doc: LegalDoc }): ReactNode {
  return (
    <ul className="space-y-2.5 text-sm">
      {doc.sections.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="block leading-snug text-mist transition-colors hover:text-crimson-2"
          >
            {s.title}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function LegalDocument({ doc }: { doc: LegalDoc }) {
  const others = legalDocs.filter((d) => d.slug !== doc.slug);

  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
      <main className="gutter mx-auto w-full max-w-6xl pb-20 pt-28 lg:pt-36">
        <header className="border-b border-veil/10 pb-10">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-crimson-2/30 bg-crimson-2/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-crimson-2">
            <ShieldCheck className="size-3.5" aria-hidden />
            {doc.badge}
          </span>
          <h1 className="font-display text-[clamp(2.8rem,7vw,5rem)] leading-[0.92] tracking-wide text-bone">
            {doc.title}
          </h1>
          <p className="mt-4 text-sm text-smoke">
            Last updated: <Inline text={doc.lastUpdated} />
          </p>
          <div className="mt-6 max-w-3xl space-y-4">
            {doc.intro.map((p) => (
              <p key={p} className="text-base leading-relaxed text-mist">
                <Inline text={p} />
              </p>
            ))}
          </div>
        </header>

        <details className="group mt-8 rounded-xl border border-veil/10 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-bone [&::-webkit-details-marker]:hidden">
            On this page
            <ChevronDown
              className="size-4 text-mist transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <div className="border-t border-veil/10 px-4 py-4">
            <Contents doc={doc} />
          </div>
        </details>

        <div className="mt-4 grid gap-12 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <article className="max-w-3xl">
            {doc.sections.map((s) => (
              <section
                key={s.id}
                id={s.id}
                className="scroll-mt-28 border-b border-veil/10 py-8 last:border-b-0"
              >
                <h2 className="text-xl font-semibold leading-snug text-bone sm:text-2xl">
                  {s.title}
                </h2>
                {s.blocks.map((b, i) => (
                  <Block key={`${s.id}-${i}`} block={b} />
                ))}
              </section>
            ))}

            {doc.ctas.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {doc.ctas.map((c, i) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    className={
                      i === 0
                        ? "inline-flex min-h-11 items-center gap-2 rounded-full bg-crimson px-6 text-sm font-bold text-white transition hover:bg-blaze-deep"
                        : "inline-flex min-h-11 items-center gap-2 rounded-full border border-veil/25 px-6 text-sm font-bold text-bone transition hover:border-bone"
                    }
                  >
                    {c.label} →
                  </Link>
                ))}
              </div>
            )}

            <nav
              aria-label="Other policies"
              className="mt-12 rounded-2xl border border-veil/10 p-5 sm:p-6"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-smoke">
                Other policies
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {others.map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/${d.slug}`}
                      className="text-base text-bone underline decoration-veil/25 underline-offset-4 transition-colors hover:text-crimson-2 hover:decoration-crimson-2"
                    >
                      {d.badge}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </article>

          <aside className="hidden lg:block">
            <nav
              aria-label="On this page"
              className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pb-4 pr-1"
            >
              <p className="mb-4 text-sm font-semibold text-bone">
                On this page
              </p>
              <Contents doc={doc} />
            </nav>
          </aside>
        </div>
      </main>
    </SeriesRoot>
  );
}
