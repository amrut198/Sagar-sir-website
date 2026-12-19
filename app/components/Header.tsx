"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const ACCESS_URL =
  "https://course.sagarbabar.com/s/authenticate?url=/t/activecourses";

const courses = [
  { title: "Business 1.0", href: "/courses/business-1.0" },
  { title: "Sales & Marketing", href: "/courses/sales-marketing" },
  { title: "Business Canvas", href: "/courses/business-canvas" },
  { title: "LinkedIn Growth", href: "/courses/linkedin-growth" },
  { title: "Ultimate Business Bundle", href: "/courses/ultimate-business-bundle" },
];

const navLinks = [
  { label: "About Me", href: "/about" },
  { label: "Courses", href: "/all-courses", dropdown: true },
  { label: "Gallery", href: "/gallery" },
  { label: "Mentorship", href: "/mentorship" },
  { label: "Growth Community", href: "/growth" },
];

const linkClass =
  "group relative inline-flex items-center gap-1 py-1 text-[15px] font-medium text-white/90 transition-colors hover:text-[#ff1f1f]";

function Underline() {
  return (
    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-[#ff1f1f] transition-transform duration-300 group-hover:scale-x-100" />
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[70] border-b border-white/[0.08] transition-colors duration-300 ${
        scrolled || open ? "bg-[#0a0a0b]/90 backdrop-blur-md" : "bg-[#0a0a0b]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between px-6 lg:h-[78px] lg:px-14">
        <Link
          href="/"
          className="flex items-center"
          onClick={() => setOpen(false)}
          aria-label="Sagar Babar – home"
        >
          <Image
            src="/logo-white.png"
            alt="Sagar Babar"
            width={868}
            height={324}
            priority
            className="h-12 w-auto lg:h-[62px]"
          />
        </Link>

        <nav
          className="hidden items-center gap-10 xl:gap-12 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.href} className="group/dd relative">
                <Link href={link.href} className={linkClass} aria-haspopup="true">
                  {link.label}
                  <ChevronDown className="size-4 transition-transform duration-300 group-hover/dd:rotate-180" />
                  <Underline />
                </Link>
                <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-4 opacity-0 transition-[opacity,visibility] duration-200 group-hover/dd:visible group-hover/dd:opacity-100 group-focus-within/dd:visible group-focus-within/dd:opacity-100">
                  <div className="w-64 rounded-xl border border-white/10 bg-[#141213] p-2 shadow-2xl shadow-black/60">
                    {courses.map((course) => (
                      <Link
                        key={course.href}
                        href={course.href}
                        className="block rounded-lg px-3 py-2 text-sm text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {course.title}
                      </Link>
                    ))}
                    <Link
                      href="/all-courses"
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#ff1f1f] transition-colors hover:bg-white/5"
                    >
                      All Courses
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
                <Underline />
              </Link>
            ),
          )}
        </nav>

        <a
          href={ACCESS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden items-center gap-1.5 text-[15px] font-bold text-white lg:inline-flex"
        >
          Access Courses
          <ArrowUpRight
            strokeWidth={2.75}
            className="size-6 text-[#ff1f1f] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg text-zinc-200 transition-colors hover:text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/[0.08] bg-[#0a0a0b]/95 backdrop-blur-md lg:hidden">
          <nav className="mx-auto max-w-[1480px] px-6 py-4" aria-label="Mobile navigation">
            {navLinks.map((link) =>
              link.dropdown ? (
                <details key={link.href} className="group border-b border-white/[0.08]">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-[15px] font-medium text-zinc-200 [&::-webkit-details-marker]:hidden">
                    {link.label}
                    <ChevronDown className="size-4 text-zinc-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="pb-3">
                    {courses.map((course) => (
                      <Link
                        key={course.href}
                        href={course.href}
                        onClick={() => setOpen(false)}
                        className="block py-2 pl-3 text-sm text-zinc-400 hover:text-white"
                      >
                        {course.title}
                      </Link>
                    ))}
                    <Link
                      href="/all-courses"
                      onClick={() => setOpen(false)}
                      className="block py-2 pl-3 text-sm font-semibold text-[#ff1f1f]"
                    >
                      All Courses
                    </Link>
                  </div>
                </details>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/[0.08] py-3 text-[15px] font-medium text-zinc-200 hover:text-[#ff1f1f]"
                >
                  {link.label}
                </Link>
              ),
            )}
            <div className="pt-4">
              <a
                href={ACCESS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[#ff1f1f] !text-[12px] font-bold text-white"
              >
                Access Courses
                <ArrowUpRight strokeWidth={2.5} className="size-5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
