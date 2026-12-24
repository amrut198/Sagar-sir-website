/* Copy from content/pages/business-coach.md. Left out until confirmed: the mentorship fee, private one-on-one consulting,
   the LinkedIn Playbook's language, and links to pages the site does not have yet. */
import type { Faq } from "@/components/course-page/types";

export const hero = {
  title: "Marathi Business Coach",
  accent: "for owners who are busy but not growing",
  sub: "You open early, close late, and the bank balance looks the same as last year. Sagar Babar teaches you, in simple Marathi, to sell better, price correctly, hold on to your cash and build a team that works without you standing over it.",
  says: ["There is turnover, but no money in the bank.", "Customers come once and never come back.", "If I take one week off, everything stops."],
  stats: [
    { n: "5,000+", l: "learners so far" },
    { n: "1,698", l: "in Business 1.0" },
    { n: "2.5 lakh+", l: "on Instagram" },
  ],
};

/* Six things owners bring, where the problem usually starts, and what to do on Monday. */
export const cases = [
  { id: "cash", short: "No money in the bank", says: "There is turnover, but no money in the bank.", start: "Usually it is with your customers. One who takes 60 days to pay can empty the account in a good month.", monday: "List who owes you money and since when. Call the oldest one first.", help: { label: "Cash Flow, in Business 1.0", href: "/courses/business-1.0" } },
  { id: "flat", short: "Sales gone flat", says: "Sales were good last year. This year they are flat.", start: "Often enquiries still come, but nobody follows up after the price is shared.", monday: "Count last month's enquiries. How many got a second call?", help: { label: "Sales & Marketing", href: "/courses/sales-marketing" } },
  { id: "repeat", short: "Customers don't return", says: "Customers come once and never come back.", start: "Nobody stays in touch after the first bill, or a complaint was never closed.", monday: "Message ten old customers. Ask what they needed next.", help: { label: "Customer Service, in Business 1.0", href: "/courses/business-1.0" } },
  { id: "price", short: "Unsure of the price", says: "I don't know if my price is right.", start: "Your own salary is missing from the cost, so the price only looks profitable.", monday: "Add your salary to one product's cost, then look at the margin again.", help: { label: "Business Canvas", href: "/courses/business-canvas" } },
  { id: "staff", short: "Staff keep leaving", says: "Staff leave after six months.", start: "They were never told what good work looks like, so every day depends on your mood.", monday: "Write one page for one role: tasks, target, who checks it.", help: { label: "Team Building, in Business 1.0", href: "/courses/business-1.0" } },
  { id: "week-off", short: "Can't take a week off", says: "If I take one week off, everything stops.", start: "Every decision still passes through you, even the small ones.", monday: "Note each decision you make this week. Hand one of them over.", help: { label: "6-Month Mentorship", href: "/mentorship" } },
];

export const record = [
  { src: "/images/sagar-office-team.webp", alt: "Sagar Babar with his team at Comsense Technologies", tag: "He runs a company", title: "Comsense Technologies", text: "Co-founded in 2014 with colleagues from IBM. Today it has 100+ clients.", position: "30% 25%" },
  { src: "/images/fadnavis-banner.webp", alt: "Sagar Babar with Shri Devendra Fadnavis", tag: "Public work", title: "With Shri Devendra Fadnavis", text: "He also leads AI and IT at the Maharashtra Economic Development Council.", position: "50% 40%" },
  { src: "/images/course-s1.webp", alt: "Sagar Babar in conversation on an MEDC stage", tag: "He speaks", title: "On stage at MEDC", text: "And at TiECon Pune 2025 and MachineCon in Singapore.", position: "25% 35%" },
  { src: "/images/hero-will-smith.webp", alt: "Sagar Babar with Will Smith", tag: "From his IBM years", title: "With Will Smith", text: "At IBM Amplify 2017.", position: "50% 30%" },
];

export const pillars = [
  { title: "Mindset", first: "First", line: "Think like the owner, not like the busiest employee in the shop.", points: ["Decide with numbers", "Say your price without fear"], photo: "/images/sagar-about.webp", position: "42% 20%" },
  { title: "Foundation", first: "Then", line: "Get the basics right: customer, price, cash, team and sales.", points: ["Know who really buys", "Know what is left after costs"], photo: "/images/course-s4.webp", position: "69% 30%" },
  { title: "Execution", first: "Every week", line: "Keep small habits on fixed days, and the plan turns into money.", points: ["A daily sales report", "A review every Monday"], photo: "/images/sagar-lounge.webp", position: "16% 30%" },
];

/* What coaching can change, as before and after. */
export const canChange = [
  { before: "Running on guesswork", after: "Weekly numbers", text: "You look at a few key figures every week instead of judging the business by mood." },
  { before: "\"Business is slow\"", after: "A named problem", text: "\"Credit to three dealers is too long.\" Once it has a name, you can fix it." },
  { before: "Decisions in a hurry", after: "Thought through first", text: "A lease, a loan or a hire gets discussed with someone before you sign." },
  { before: "Everything on your desk", after: "Work your team owns", text: "Roles, checklists and reviews get written down, so work moves without you." },
];
export const cannotChange = ["A product nobody wants", "A market that is shrinking", "Hours you won't put in", "How fast results come"];

export const ask = [
  { q: "Does he run a business himself?", a: "Yes. Comsense Technologies, since 2014." },
  { q: "Does he teach in your language?", a: "Simple Marathi. GST stays GST." },
  { q: "Do you get tools, or only motivation?", a: "Worksheets, a one-page canvas and an Excel cash sheet." },
  { q: "Does he promise income?", a: "No. Be careful with anyone who does." },
  { q: "Can you start small?", a: "Free on WhatsApp, or a course at ₹499." },
];

export const coFaqs: Faq[] = [
  { q: "How much does it cost to work with Sagar?", a: "The WhatsApp community is free. Courses are one-time payments, from Business Canvas at ₹499 to the three-course bundle at ₹3,499. For the current mentorship fee, write to us.", link: { label: "Ask about the fee", href: "/contact" } },
  { q: "I never studied business. Will I understand?", a: "Yes. The lessons are made for owners, not MBA students, and the examples come from shops, tiffin services, agencies and farms." },
  { q: "Will this work in a village or a small town?", a: "Yes. Datta Dhige, one of the course learners, sells organic vegetables in Chikhli, Buldhana. Selling, pricing and collecting money need the same basics there." },
  { q: "Course or mentorship: which one do I need?", a: "Take a course if you want to learn the method and can apply it alone. Choose mentorship if you already have turnover and a team, and need someone to check your numbers every week.", link: { label: "Compare all programs", href: "/programs" } },
  { q: "How will I know the coaching is working?", a: "In three or four months you should be able to say last month's sales, cash received and dues without looking them up. Some regular work should be happening without you, and you should have changed at least one price, credit rule or process." },
  { q: "Do you guarantee results?", a: "No. You get methods, tools and straight feedback, including \"this idea will not work\". The result depends on your market and on how regularly you apply them." },
  { q: "What do you expect from me?", a: "Your real numbers, time for the worksheets, and the patience to change one thing at a time." },
  { q: "Can I really start with a small amount?", a: "Yes, and I would suggest it. You can test any coach with a low-cost course before you pay for a long programme. Business Canvas is ₹499. The WhatsApp community, the podcast and the YouTube videos cost nothing." },
  { q: "How is the mentorship different from a course?", a: "A course teaches you the method, and you apply it on your own. The mentorship adds a regular review of your own numbers and decisions, with one-on-one time in every session and a call from the team each week." },
  { q: "Who will I actually talk to?", a: "Sagar leads the group sessions and the one-on-one time. His team makes the weekly calls and helps with course access and questions.", link: { label: "Read Sagar’s story", href: "/about" } },
  { q: "Can I bring a problem that is about family and not only business?", a: "If it affects the business, yes. Who decides, who gets paid and who takes over later are business questions too." },
];
