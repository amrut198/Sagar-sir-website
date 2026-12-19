import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import CurrentYear from "./CurrentYear";

const courseLinks = [
  { label: "Business 1.0", href: "/courses/business-1.0" },
  { label: "Sales & Marketing", href: "/courses/sales-marketing" },
  { label: "Business Canvas", href: "/courses/business-canvas" },
  { label: "LinkedIn Growth", href: "/courses/linkedin-growth" },
  { label: "Ultimate Bundle", href: "/courses/ultimate-business-bundle" },
  { label: "All Courses", href: "/all-courses" },
];

const exploreLinks = [
  { label: "About Me", href: "/about" },
  { label: "Mentorship", href: "/mentorship" },
  { label: "Growth Community", href: "/growth" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blogs", href: "/blogs" },
];

const communityLinks = [
  { label: "YouTube", href: "https://www.youtube.com/@Sagarbabar_" },
  { label: "Instagram", href: "https://www.instagram.com/sagarbabar/" },
  { label: "Facebook", href: "https://www.facebook.com/sagarbabar2040" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sagarbabar/" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];

const columns = [
  { heading: "Courses", links: courseLinks },
  { heading: "Explore", links: exploreLinks },
  { heading: "Community", links: communityLinks },
  { heading: "Legal", links: legalLinks },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#071a34]/10 bg-white dark:border-white/10 dark:bg-[#070815]">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
          <div className="flex flex-col items-start gap-5">
            <Image
              src="/logo-black.png"
              alt="Sagar Babar logo"
              width={793}
              height={315}
              className="h-16 w-auto dark:hidden"
            />
            <Image
              src="/logo-white.png"
              alt="Sagar Babar logo"
              width={868}
              height={324}
              className="hidden h-16 w-auto dark:block"
            />
            <p className="max-w-xs text-[15px] leading-relaxed text-[#4a5380] dark:text-white/60">
              Building strong businesses through clarity, discipline, and
              technology — empowering entrepreneurs and institutions for
              sustainable growth.
            </p>
            <a
              href="mailto:contact@sagarbabar.com"
              className="text-sm font-medium text-[#4a5380] transition-colors hover:text-[#4169e1] dark:text-white/60 dark:hover:text-[#8ea3ee]"
            >
              contact@sagarbabar.com
            </a>
          </div>

          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-4" aria-label="Footer">
            {columns.map(({ heading, links }) => (
              <div key={heading}>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#071a34]/60 dark:text-white/50">
                  {heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      {href.startsWith("http") ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-[#071a34]/80 transition-colors hover:text-[#4169e1] dark:text-white/70 dark:hover:text-[#8ea3ee]"
                        >
                          {label}
                        </a>
                      ) : (
                        <Link
                          href={href}
                          className="text-sm text-[#071a34]/80 transition-colors hover:text-[#4169e1] dark:text-white/70 dark:hover:text-[#8ea3ee]"
                        >
                          {label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <blockquote className="mx-auto mt-14 max-w-2xl text-center text-[15px] leading-relaxed text-[#071a34]/70 dark:text-white/60">
          &ldquo;Entrepreneurship is not about speed or scale alone — it is
          about building businesses that last.&rdquo;
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4a5380] dark:text-white/50">
            — Sagar Babar
          </p>
        </blockquote>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#071a34]/10 pt-6 sm:flex-row dark:border-white/10">
          <p className="text-xs text-[#4a5380] dark:text-white/50">
            © <CurrentYear /> Sagar Babar. All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#071a34]/70 transition-colors hover:text-[#4169e1] dark:text-white/60 dark:hover:text-[#8ea3ee]"
          >
            Back to the top
            <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
