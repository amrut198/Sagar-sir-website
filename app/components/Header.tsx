"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../i18n";

const EASE = [0.22, 1, 0.36, 1] as const;

const ACCESS_URL =
  "https://course.sagarbabar.com/s/authenticate?url=/t/activecourses";

const courses = [
  { key: "header.business10", href: "/courses/business-1.0" },
  { key: "header.salesMarketing", href: "/courses/sales-marketing" },
  { key: "header.businessCanvas", href: "/courses/business-canvas" },
  { key: "header.linkedInGrowth", href: "/courses/linkedin-growth" },
  { key: "header.ultimateBundle", href: "/courses/ultimate-business-bundle" },
];

const navLinks = [
  { key: "common.home", href: "/" },
  { key: "header.aboutMe", href: "/about" },
  { key: "header.courses", href: "/all-courses", dropdown: true },
  { key: "header.gallery", href: "/gallery" },
  { key: "header.mentorship", href: "/mentorship" },
  { key: "header.growthCommunity", href: "/growth" },
];

function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const seg = (active: boolean) =>
    `rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide transition ${
      active ? "bg-[#e5132b] text-white" : "text-[#a7a6ad] hover:text-[#f4f1ec]"
    }`;
  return (
    <div className={`flex items-center rounded-full border border-white/15 bg-white/[0.04] p-0.5 ${className}`} role="group" aria-label="Language">
      <button type="button" onClick={() => setLang("en")} aria-pressed={lang === "en"} className={seg(lang === "en")}>
        EN
      </button>
      <button type="button" onClick={() => setLang("mr")} aria-pressed={lang === "mr"} className={seg(lang === "mr")}>
        मराठी
      </button>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const { t } = useLanguage();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 400 && y > prev && !open);
  });

  const isActive = (href: string) => (href === "/" ? pathname === "/" || pathname === "/hero-section-2" : pathname.startsWith(href));

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[70]"
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div
        className={`flex h-16 items-center justify-between gap-6 px-[clamp(16px,4vw,56px)] transition-[background,backdrop-filter] duration-500 md:h-[72px] ${
          solid || open ? "bg-[#07070a]/80 backdrop-blur-xl" : "bg-gradient-to-b from-black/80 to-transparent"
        }`}
      >
        <div className="flex items-center gap-8 lg:gap-10">
          <Link href="/" onClick={() => setOpen(false)} aria-label="Sagar Babar – home" className="flex items-center">
            <Image src="/logo-white.png" alt="Sagar Babar" width={868} height={324} priority className="h-10 w-auto md:h-14" />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              const cls = `relative inline-flex items-center gap-1 whitespace-nowrap text-[15px] font-medium transition ${active ? "text-[#f4f1ec]" : "text-[#a7a6ad] hover:text-[#f4f1ec]"}`;
              const underline = active && <span className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded bg-[#e5132b]" />;
              return link.dropdown ? (
                <div key={link.href} className="group/dd relative">
                  <Link href={link.href} className={cls} aria-haspopup="true">
                    {t(link.key)}
                    <ChevronDown className="size-3.5 transition-transform duration-300 group-hover/dd:rotate-180" />
                    {underline}
                  </Link>
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition-[opacity,visibility] duration-200 group-hover/dd:visible group-hover/dd:opacity-100 group-focus-within/dd:visible group-focus-within/dd:opacity-100">
                    <div className="w-60 rounded-xl border border-white/10 bg-[#0e0e13]/95 p-2 shadow-2xl backdrop-blur-xl">
                      <p className="px-3 pb-2 pt-1 text-[10px] font-semibold tracking-[0.24em] text-[#6d6c75]">{t("header.coursesLabel")}</p>
                      {courses.map((course) => (
                        <Link
                          key={course.href}
                          href={course.href}
                          className="block rounded-lg px-3 py-2 text-sm text-[#f4f1ec] transition hover:bg-white/5"
                        >
                          {t(course.key)}
                        </Link>
                      ))}
                      <Link href="/all-courses" className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#ff3d5a] transition hover:bg-white/5">
                        {t("header.allCourses")}
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={link.href} href={link.href} className={cls}>
                  {t(link.key)}
                  {underline}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <LangToggle className="hidden shrink-0 lg:flex" />
          <a
            href={ACCESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="access-btn hidden shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#f4f1ec] sm:block"
          >
            <span className="relative z-10">{t("header.accessCourses")}</span>
          </a>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <motion.span className="block h-0.5 w-5 bg-[#f4f1ec]" animate={{ rotate: open ? 45 : 0, y: open ? 4 : 0 }} />
            <motion.span className="block h-0.5 w-5 bg-[#f4f1ec]" animate={{ rotate: open ? -45 : 0, y: open ? -4 : 0 }} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile navigation"
            className="border-b border-white/5 bg-[#07070a]/95 px-[clamp(16px,4vw,56px)] pb-6 pt-2 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {navLinks.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block w-full py-3 text-left font-display text-3xl tracking-wide ${isActive(l.href) ? "text-[#ff3d5a]" : "text-[#f4f1ec]"}`}
                >
                  {t(l.key)}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * navLinks.length }}>
              <a href={ACCESS_URL} target="_blank" rel="noopener noreferrer" className="block w-full py-3 text-left font-display text-3xl tracking-wide text-[#f4f1ec]">
                {t("header.accessCourses")} ↗
              </a>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * (navLinks.length + 1) }} className="py-3">
              <LangToggle className="lg:hidden" />
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
