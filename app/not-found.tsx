import type { Metadata } from "next";
import Link from "@/components/shared/SiteLink";
import { ArrowUpRight, GraduationCap, House, LogIn, Mail, UserRound, type LucideIcon } from "lucide-react";
import SeriesRoot from "@/components/home/SeriesRoot";

export const metadata: Metadata = {
  title: "Page not found | Sagar Babar",
  robots: { index: false, follow: true },
  description: "The page you are looking for does not exist or has moved.",
};

const ACCESS_URL = "https://course.sagarbabar.com/s/authenticate?url=/t/activecourses";

const places: { href: string; title: string; text: string; icon: LucideIcon; external?: boolean }[] = [
  { href: "/", title: "Home", text: "Back to the homepage", icon: House },
  { href: "/courses", title: "Courses", text: "Business courses in Marathi", icon: GraduationCap },
  { href: "/#about", title: "About Sagar", text: "Who teaches the courses", icon: UserRound },
  { href: ACCESS_URL, title: "Course login", text: "Open the courses you bought", icon: LogIn, external: true },
  { href: "/contact", title: "Contact", text: "Write to the team", icon: Mail },
];

export default function NotFound() {
  return (
    <SeriesRoot className="flex-1 bg-ink text-bone">
      <main className="relative isolate overflow-hidden pb-20 pt-32 sm:pb-28 lg:pt-40">
        <div aria-hidden className="absolute left-1/2 top-24 -z-10 hidden size-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(229,19,43,0.18),transparent)] lg:block light:opacity-50" />

        <div className="gutter flex flex-col items-center text-center">
          <span className="rounded-full border border-crimson-2/40 bg-crimson-2/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-crimson-2">Error 404</span>
          <p aria-hidden className="text-outline mt-6 select-none font-display leading-[0.8]" style={{ fontSize: "clamp(9rem, 26vw, 19rem)" }}>
            404
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[0.9] tracking-wide text-bone">
            This page doesn&apos;t exist, <span className="whitespace-nowrap font-serif text-[0.85em] normal-case italic tracking-normal text-crimson-2">or it has moved.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mist sm:text-lg">The link may be old, or the page is still being built. These places will get you back on track.</p>
        </div>

        <ul className="gutter mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {places.map((p, i) => {
            const Icon = p.icon;
            const cls = `group flex h-full flex-col rounded-2xl p-5 text-left ring-1 transition duration-300 hover:-translate-y-1 ${
              i === 0 ? "bg-crimson-2/[0.08] ring-crimson-2/50" : "bg-ink-2 ring-veil/10 hover:ring-crimson-2/40"
            }`;
            const inner = (
              <>
                <span className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-full border border-veil/15 text-crimson-2 transition-colors group-hover:border-crimson-2/50">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <ArrowUpRight className="size-5 text-smoke transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson-2" aria-hidden />
                </span>
                <span className="mt-8 block text-lg font-semibold text-bone">{p.title}</span>
                <span className="mt-1 block text-sm leading-snug text-mist">{p.text}</span>
              </>
            );
            return (
              <li key={p.title} className={i === places.length - 1 ? "col-span-2 lg:col-span-1" : undefined}>
                {p.external ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link href={p.href} className={cls}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </main>
    </SeriesRoot>
  );
}
