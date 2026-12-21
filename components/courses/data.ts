import { courses, type Course } from "@/components/home/sections/data";

export type CourseDetail = {
  course: Course;
  name: string;
  meta: string[];
  problem: string;
  outcome: { label: string; text: string };
  cta: string;
  note?: string;
};

const byId = (id: string) => {
  const c = courses.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown course id: ${id}`);
  return c;
};

/* Copy from content/pages/courses.md, Section 3. Prices match the home course cards. */
export const courseDetails: CourseDetail[] = [
  {
    course: byId("business-1"),
    name: "Business 1.0: From Zero to a ₹2 Crore Business",
    meta: ["15 modules", "About 3 hours", "Marathi", "Lifetime access"],
    problem: "A business started on instinct, without a clear customer, a budget or a grip on cash.",
    outcome: {
      label: "After it you can",
      text: "Test an idea before spending, describe your customer precisely, build a start-up budget, read a weekly cash-flow sheet, and run a Monday review of the numbers that matter.",
    },
    cta: "View course",
  },
  {
    course: byId("sales-marketing"),
    name: "Sales & Marketing",
    meta: ["Marathi"],
    problem: "A good product or service with too few paying customers.",
    outcome: {
      label: "After it you can",
      text: "Count where enquiries are lost, answer price objections without automatic discounts, follow up on a schedule, keep a daily sales report, and plan a month of local and online marketing on a small budget.",
    },
    cta: "View course",
  },
  {
    course: byId("business-canvas"),
    name: "Business Canvas",
    meta: ["Marathi"],
    problem: "An idea or business that lives only in the owner's head.",
    outcome: {
      label: "After it you can",
      text: "Put your customer, offer, channels, revenue, resources and costs on one page, and spot the weakest part of your plan before it costs money.",
    },
    cta: "View course",
  },
  {
    course: byId("linkedin-growth"),
    name: "LinkedIn Playbook",
    meta: ["7-day money-back guarantee"],
    problem: "A B2B business or professional practice that buyers can't find or don't remember.",
    outcome: {
      label: "After it you can",
      text: "Write a profile that speaks to your ideal buyer, keep a posting rhythm alongside running a business, and turn comments and connections into real conversations.",
    },
    cta: "View course",
  },
  {
    course: byId("ultimate-bundle"),
    name: "3-in-1 Ultimate Business Bundle",
    meta: ["3 courses", "Marathi"],
    problem: "Several gaps at once: no plan, weak basics and too few customers.",
    outcome: {
      label: "What's in it",
      text: "Business Canvas, Business 1.0 and Sales & Marketing, taken in a set order.",
    },
    note: "₹998 less than buying the three separately at today's prices.",
    cta: "View bundle",
  },
];

/* Section 15 of content/pages/courses.md. Questions whose answers are still unconfirmed are left out. */
export const courseFaqs = [
  {
    q: "Where do I watch the courses after buying?",
    a: "On the course platform at course.sagarbabar.com. Log in with the same details you used to buy.",
  },
  {
    q: "Is every online business course here in Marathi?",
    a: "Business 1.0, Sales & Marketing and Business Canvas are taught in Marathi, and so is the Bundle that combines them.",
  },
  {
    q: "Can I pay once and keep access?",
    a: "Business 1.0 has lifetime access. For the other courses, check the course page before you buy.",
  },
  {
    q: "Do you offer refunds?",
    a: "LinkedIn Playbook has a 7-day money-back guarantee. For other courses, see the refund policy.",
    link: { label: "Read the refund policy", href: "/refund-policy" },
  },
  {
    q: "Are there printed workbooks?",
    a: "Yes, for buyers of Business 1.0 (₹99), Sales & Marketing (₹199) and the Bundle (₹249).",
  },
  {
    q: "Do I get a certificate?",
    a: "Business 1.0 includes a certificate of completion.",
  },
  {
    q: "Can I watch on my phone?",
    a: "The lessons are online videos and can be watched on a phone with an internet connection.",
  },
  {
    q: "Do I need any business background?",
    a: "No. The courses are written for people who have never studied business. If you can manage a WhatsApp group and a calculator, you can follow them.",
  },
  {
    q: "I live in a village or small town. Are these courses for me?",
    a: "Yes. Cash, customers and pricing work the same way in a taluka as in a city, and the examples include rural and small-town businesses.",
  },
  {
    q: "Will a course guarantee my business grows?",
    a: "No course can promise that. The courses teach methods; results depend on your market, your effort and how you apply them.",
    link: { label: "Read the disclaimer", href: "/disclaimer" },
  },
];
