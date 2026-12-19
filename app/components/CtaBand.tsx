import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaBand() {
  return (
    <section className="bg-[#071a34] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8ea3ee]">
          Ready when you are
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
          Start with your biggest business challenge.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-white/60">
          Join 5,000+ entrepreneurs learning to build businesses that last —
          in simple, practical Marathi.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/all-courses"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#4353cf] px-7 text-base font-bold text-white shadow-lg shadow-[#4353cf]/40 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4169e1] hover:shadow-xl hover:shadow-[#4169e1]/50"
          >
            Explore Courses
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/mentorship"
            className="inline-flex h-12 items-center rounded-full border border-white/25 px-7 text-base font-semibold text-white/90 transition-all duration-300 hover:border-white/50 hover:text-white"
          >
            Or get 1-on-1 mentorship
          </Link>
        </div>
      </div>
    </section>
  );
}
