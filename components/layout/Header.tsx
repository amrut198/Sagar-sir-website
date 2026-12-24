"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import { usePathname } from "next/navigation";
import { ArrowRightCircle, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/app/i18n";
import { onModeChange, setMode, useMode } from "@/lib/theme";
import { ACCESS_COURSES_URL, headerMenus, type NavColumn, type NavLink } from "@/lib/navigation";

// One brand colour for every menu icon: a soft crimson tile that fills on hover.
// Solid round icons in the How I Help card colours, rotating so neighbours differ (styles in globals.css).
const ICON_TONES = ["crimson", "gold", "ember", "rose"] as const;
const iconClass = (col: number, row: number) => `sb-icon sb-icon-${ICON_TONES[(col + row) % ICON_TONES.length]}`;

const triggerClass =
  "inline-flex h-8 w-max items-center justify-center rounded-md px-3 py-1 font-heading text-[0.9375rem] font-normal text-white/80 transition-colors hover:bg-white/10 hover:text-white [[data-theme=light]_&]:text-slate-700 [[data-theme=light]_&]:hover:bg-slate-900/5 [[data-theme=light]_&]:hover:text-slate-900 lg:max-xl:px-2";

function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const seg = (active: boolean) =>
    `rounded-full px-2.5 py-1 font-heading text-xs font-normal transition ${active ? "bg-[#e5132b] text-white" : "text-current opacity-70 hover:opacity-100"}`;
  return (
    <div className={`flex items-center rounded-full border p-0.5 ${className}`} role="group" aria-label="Language">
      <button type="button" onClick={() => setLang("en")} aria-pressed={lang === "en"} className={seg(lang === "en")}>
        EN
      </button>
      <button type="button" onClick={() => setLang("mr")} aria-pressed={lang === "mr"} className={seg(lang === "mr")}>
        मराठी
      </button>
    </div>
  );
}

function ThemeToggle({ className = "size-9" }: { className?: string }) {
  const { t } = useLanguage();
  const mode = useMode();
  const next = mode === "light" ? "dark" : "light";
  return (
    <button
      type="button"
      onClick={() => setMode(next)}
      aria-label={t(next === "light" ? "Switch to light mode" : "Switch to dark mode")}
      title={t(next === "light" ? "Light mode" : "Dark mode")}
      className={[
        "grid place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:bg-white/10",
        "[[data-theme=light]_&]:border-slate-300 [[data-theme=light]_&]:bg-transparent [[data-theme=light]_&]:text-slate-700 [[data-theme=light]_&]:hover:bg-slate-900/5",
        className,
        ].join(" ")}
    >
      {mode === "light" ? <Moon className="size-4" aria-hidden /> : <Sun className="size-4" aria-hidden />}
    </button>
  );
}

function NavLinkItem({ item, tone }: { item: NavLink; tone: string }) {
  const { t } = useLanguage();
  const Icon = item.icon;
  return (
    <li>
      <Link href={item.href} className="group/item grid grid-cols-[auto_1fr] items-center gap-2.5 rounded-lg p-2 transition-colors hover:bg-veil/[0.06]">
        <div className={`relative flex size-9 items-center justify-center rounded-full ${tone}`}>
          <Icon className="size-[18px]" strokeWidth={2} aria-hidden />
        </div>
        <div className="space-y-0.5">
          <div className="font-heading text-sm font-normal text-bone">{t(item.name)}</div>
          <p className="line-clamp-1 text-xs text-mist">{t(item.description)}</p>
        </div>
      </Link>
    </li>
  );
}

function DropdownPanel({ columns }: { columns: NavColumn[] }) {
  const { t } = useLanguage();
  return (
    <div className="pointer-events-none invisible fixed inset-x-0 top-[5.25rem] z-50 -translate-y-2 px-4 opacity-0 transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-data-[navclose]:!invisible group-data-[navclose]:!-translate-y-2 group-data-[navclose]:!opacity-0 lg:px-14">
      <div className="pointer-events-auto mx-auto max-w-[95%] rounded-b-xl border-x border-b border-veil/10 bg-ink-2 p-5 pt-6 shadow-lg shadow-black/40 light:bg-white light:shadow-black/10">
        <div className="grid gap-0 divide-x divide-veil/10" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
          {columns.map((column, i) => (
            <div key={column.label} className={i === 0 ? "pr-4" : i === columns.length - 1 ? "pl-4" : "px-4"}>
              <span className="ml-2 font-heading text-xs font-normal text-smoke">{t(column.label)}</span>
              <ul className="mt-2 space-y-2">
                {column.links.map((item, row) => (
                  <NavLinkItem key={item.href} item={item} tone={iconClass(i, row)} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DesktopNav() {
  const { t } = useLanguage();
  return (
    <nav className="hidden items-center lg:flex xl:gap-1" aria-label="Main navigation">
      {headerMenus.map((menu) =>
        menu.columns ? (
          <div key={menu.label} className="group relative">
            <button className={triggerClass} aria-haspopup="true">
              {t(menu.label)}
              <ChevronDown
                className="relative top-px ml-1.5 size-3 opacity-75 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-y-px group-hover:rotate-180"
                aria-hidden
                strokeWidth={2.5}
              />
            </button>
            <div className="invisible absolute left-0 top-full h-14 w-full group-hover:visible" />
            <DropdownPanel columns={menu.columns} />
          </div>
        ) : (
          <Link key={menu.label} href={menu.href ?? "/"} className={triggerClass}>
            {t(menu.label)}
          </Link>
        ),
      )}
    </nav>
  );
}

function MobileNav() {
  const { t } = useLanguage();
  return (
    <nav aria-label="Mobile navigation" className="w-full text-bone lg:hidden">
      {headerMenus.map((menu) =>
        menu.columns ? (
          <details key={menu.label} className="group border-b border-veil/10">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-heading text-lg font-normal [&::-webkit-details-marker]:hidden">
              {t(menu.label)}
              <ChevronDown className="size-4 text-mist transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="pb-4">
              {menu.columns.map((column, ci) => (
                <div key={column.label}>
                  <p className="px-4 pb-1 pt-3 font-heading text-xs font-normal text-smoke">{t(column.label)}</p>
                  <ul>
                    {column.links.map((link, row) => {
                      const Icon = link.icon;
                      return (
                        <li key={link.href}>
                          <Link href={link.href} className="group/item grid grid-cols-[auto_1fr] items-center gap-2.5 px-4 py-2 transition-colors hover:bg-veil/[0.06]">
                            <span className={`flex size-8 items-center justify-center rounded-full ${iconClass(ci, row)}`}>
                              <Icon className="size-4" strokeWidth={2} aria-hidden />
                            </span>
                            <span className="font-heading text-base font-normal">{t(link.name)}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        ) : (
          <Link key={menu.label} href={menu.href ?? "/"} className="block border-b border-veil/10 px-4 py-4 font-heading text-lg font-normal transition-colors hover:bg-veil/[0.06]">
            {t(menu.label)}
          </Link>
        ),
      )}

      <div className="mt-6 flex flex-col gap-3 px-4 pb-6">
        <LangToggle className="self-start border-veil/20 text-bone" />
        <Link
          href="/mentorship"
          className="inline-flex items-center justify-center rounded-full border border-[#e5132b] px-6 py-2 font-heading text-base font-normal text-[#e5132b] transition-colors hover:bg-[#e5132b]/5"
        >
          {t("Apply for Mentorship")}
        </Link>
        <a
          href={ACCESS_COURSES_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="sb-slide-btn inline-flex items-center justify-center rounded-full px-6 py-2 font-heading text-base font-normal text-white shadow-md transition-transform hover:-translate-y-0.5"
        >
          {t("header.accessCourses")}
        </a>
      </div>
    </nav>
  );
}

// Light sections opt in with [data-nav-light]; the header then switches to dark text and the black logo.
function useHeaderTheme(pathname: string) {
  useEffect(() => {
    const header = document.getElementById("site-header");
    if (!header) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      const line = 44;
      let light = document.documentElement.dataset.mode === "light";
      document.querySelectorAll<HTMLElement>("[data-nav-light]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom >= line) light = true;
      });
      header.dataset.theme = light ? "light" : "";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const offMode = onModeChange(check);
    return () => {
      offMode();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);
}

const IDLE = 2500;

// In the first section the header stays. After it, scrolling down hides the header, scrolling up brings it back, and it leaves again
// when the page rests. globals.css does the sliding and keeps the header in place while a menu is open.
function useHideOnScroll(pathname: string) {
  useEffect(() => {
    const root = document.documentElement;
    const header = document.getElementById("site-header")!;
    let last = window.scrollY;
    let timer = 0;
    const show = () => root.removeAttribute("data-header");
    const hide = () => root.setAttribute("data-header", "away");
    const heroEnd = () => {
      const hero = [...document.querySelectorAll<HTMLElement>("main section, main header")].find((e) => e.offsetHeight > 0);
      const end = hero ? hero.getBoundingClientRect().bottom + window.scrollY : 0;
      return Math.max(90, Math.min(end, window.innerHeight) - 90);
    };
    const rest = () => {
      if (window.matchMedia("(hover: hover)").matches && header.matches(":hover")) timer = window.setTimeout(rest, IDLE);
      else hide();
    };
    const onScroll = () => {
      const y = Math.max(0, Math.min(window.scrollY, root.scrollHeight - window.innerHeight));
      window.clearTimeout(timer);
      if (y < heroEnd()) {
        show();
        last = y;
        return;
      }
      if (Math.abs(y - last) >= 8) {
        if (y > last) hide();
        else show();
        last = y;
      }
      if (!root.hasAttribute("data-header")) timer = window.setTimeout(rest, IDLE);
    };
    show();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
      show();
    };
  }, [pathname]);
}

// Close a hover-opened dropdown or the mobile panel after a link inside it is clicked.
function useNavAutoClose() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const desktop = document.querySelector('nav[aria-label="Main navigation"]');
    desktop?.addEventListener(
      "click",
      (e) => {
        const group = (e.target as HTMLElement).closest("a[href]")?.closest(".group") as HTMLElement | null;
        if (!group) return;
        group.setAttribute("data-navclose", "");
        (document.activeElement as HTMLElement | null)?.blur();
        group.addEventListener("mouseleave", () => group.removeAttribute("data-navclose"), { once: true, signal });
      },
      { signal },
    );
    const mobile = document.querySelector('nav[aria-label="Mobile navigation"]');
    mobile?.addEventListener(
      "click",
      (e) => {
        if (!(e.target as HTMLElement).closest("a[href]")) return;
        const toggle = document.getElementById("mobile-nav-toggle") as HTMLInputElement | null;
        if (toggle) toggle.checked = false;
      },
      { signal },
    );
    return () => controller.abort();
  }, []);
}

export default function Header() {
  const pathname = usePathname();
  const { t } = useLanguage();
  useHeaderTheme(pathname);
  useHideOnScroll(pathname);
  useNavAutoClose();

  return (
    <header id="site-header" className="sb-header-frost font-heading pointer-events-none fixed inset-x-0 top-0 z-[70] border-white/10 px-4 lg:border-b lg:px-4 xl:px-14">
      <div
        className={[
          "group/nav pointer-events-auto relative z-[70] mx-auto h-14 w-full max-w-[95%] lg:h-20 lg:max-xl:max-w-none",
          "transition-[height,background-color,border-radius,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "max-lg:mt-4 max-lg:rounded-2xl max-lg:shadow-sm",
          "max-lg:has-[:checked]:h-[calc(100vh-2rem)] max-lg:has-[:checked]:overflow-hidden max-lg:has-[:checked]:bg-ink-2 max-lg:has-[:checked]:shadow-lg",
        ].join(" ")}
      >
        <input type="checkbox" id="mobile-nav-toggle" aria-label="Toggle navigation menu" className="peer sr-only !absolute lg:hidden" />

        <div className="mx-auto px-6 max-lg:h-14 lg:h-full lg:px-2 xl:px-8">
          <div className="relative flex items-center justify-between max-lg:h-14 max-lg:flex-wrap lg:h-full">
            <Link href="/" aria-label="home" className="flex shrink-0 items-center">
              <Image
                src="/images/logo-white-small.webp"
                alt="Sagar Babar logo in the header, white"
                width={868}
                height={324}
                priority
                className="sb-logo-white h-9 w-auto lg:h-12 [[data-theme=light]_&]:hidden"
              />
              <Image
                src="/images/logo-black-small.webp"
                alt="Sagar Babar logo in the header, black"
                width={868}
                height={324}
                priority
                className="sb-logo-black hidden h-9 w-auto lg:h-12 [[data-theme=light]_&]:block"
              />
            </Link>

            <div className="hidden lg:flex lg:flex-1 lg:justify-center">
              <DesktopNav />
            </div>

            <ThemeToggle className="relative z-20 ml-auto mr-4 size-8 lg:hidden" />
            <label
              htmlFor="mobile-nav-toggle"
              className="relative z-20 -m-2.5 -mr-3 cursor-pointer p-2.5 text-white lg:hidden [[data-theme=light]_&]:text-slate-900"
            >
              <Menu className="size-5 transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-has-[:checked]/nav:rotate-90 group-has-[:checked]/nav:scale-0 group-has-[:checked]/nav:opacity-0" />
              <X className="absolute inset-0 m-auto size-5 -rotate-90 scale-0 opacity-0 transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-has-[:checked]/nav:rotate-0 group-has-[:checked]/nav:scale-100 group-has-[:checked]/nav:opacity-100" />
            </label>

            <div className="hidden shrink-0 lg:flex lg:items-center lg:gap-1.5 xl:gap-3">
              <LangToggle className="border-white/15 bg-white/[0.04] text-white [[data-theme=light]_&]:border-slate-300 [[data-theme=light]_&]:bg-transparent [[data-theme=light]_&]:text-slate-700" />
              <ThemeToggle />
              <a
                href={ACCESS_COURSES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sb-slide-btn inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full px-5 font-heading text-[0.9375rem] lg:max-xl:px-3.5 font-normal text-white shadow-md transition-transform hover:-translate-y-0.5"
              >
                {t("header.accessCourses")} <ArrowRightCircle className="ml-2 size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="hidden overflow-y-auto peer-checked:block max-lg:max-h-[calc(100vh-6rem)] lg:!hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
