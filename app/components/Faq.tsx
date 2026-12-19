import { Plus } from "lucide-react";

const faqs = [
  {
    q: "Who are these courses for?",
    a: "Students, aspiring entrepreneurs and startups building the right foundation early, small business owners bringing structure to a growing business, and institutions building entrepreneurial capacity at scale.",
  },
  {
    q: "Are the courses in Marathi or English?",
    a: "The core courses are taught in simple, practical Marathi so complex business concepts are easy to grasp — and learners from non-Marathi backgrounds have also found them clear and easy to follow.",
  },
  {
    q: "What does Business 1.0 cover?",
    a: "A structured pathway to build a business from idea to ₹2 Crore revenue — entrepreneurial mindset, business fundamentals, and disciplined execution, all in one course.",
  },
  {
    q: "How do I access my courses after enrolling?",
    a: "Every enrollment gets access through course.sagarbabar.com — use the Access Courses button to log in and watch your active courses anytime.",
  },
  {
    q: "Can I work with Sagar Sir one-on-one?",
    a: "Yes — 1-on-1 mentorship is available for founders who want direct, personal guidance. Apply through the Mentorship page.",
  },
  {
    q: "What is the Growth Community?",
    a: "A community for entrepreneurs who want structured, sustainable growth — learning, accountability, and support that continues beyond the courses.",
  },
  {
    q: "How is this different from other business courses?",
    a: "These courses are developed from real entrepreneurial and enterprise experience, refined through engagement with market leaders, experts, and institutions — not theory.",
  },
  {
    q: "Do you work with institutions and academia?",
    a: "Yes — collaborations with academia and industry to build resilient enterprises and future-ready talent, from workshops to long-term programs.",
  },
];

export default function Faq() {
  return (
    <section className="bg-[#f8f9fe] py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,42.5rem)] lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2e3a9e]">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071a34] lg:text-4xl">
            A few practical questions.
          </h2>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#4a5380]">
            Everything entrepreneurs usually ask before enrolling in a course
            or applying for mentorship.
          </p>
        </div>

        <div className="divide-y divide-[#071a34]/10">
          {faqs.map(({ q, a }, i) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-baseline gap-4 [&::-webkit-details-marker]:hidden">
                <span className="text-xs font-bold text-[#4169e1]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-base font-semibold text-[#071a34]">
                  {q}
                </span>
                <Plus
                  className="size-4 shrink-0 self-center text-[#4a5380] transition-transform duration-300 group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="mt-3 pl-10 pr-8 text-[15px] leading-relaxed text-[#4a5380]">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
