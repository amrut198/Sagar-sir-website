/* Copy from content/pages/business-coach-pune.md. Left out until confirmed: Pune meetups with dates, in-person sessions,
   the month-by-month mentorship order, the mentorship fee, and links to pages the site does not have yet. */
import type { Faq } from "@/components/course-page/types";

export const hero = {
  accent: "for owners squeezed by rent, staff and competition",
  sub: "The rent goes up at every renewal, trained staff leave for a bigger brand, and a new competitor opens two shops away. Find which one is eating the profit, and fix that one first.",
  places: ["Laxmi Road", "Baner", "Chakan", "Kothrud", "Hinjewadi", "Tulshibaug", "Hadapsar", "Wakad", "Bhosari", "Viman Nagar", "Pimpri-Chinchwad", "Market Yard"],
};

export const areas = [
  { id: "old", title: "Old city", places: "Laxmi Road, Tulshibaug, the peths, Market Yard", text: "Loyal customers, but the younger ones compare prices on the phone. We modernise the shop without losing its trust." },
  { id: "new", title: "New Pune", places: "Baner, Aundh, Wakad, Hinjewadi, Kharadi", text: "High rent, and a copy of your shop every few months. We check if the rent pays, and why customers return." },
  { id: "industrial", title: "Industrial belt", places: "Chakan, Bhosari, Talegaon, Ranjangaon", text: "Two big customers, and payment after 60 to 90 days. We work on cash and on depending less on one buyer." },
  { id: "home", title: "Home and online", places: "Bakers, tiffins, boutiques, Instagram sellers", text: "Orders from friends, then silence. We build steady customers and a price that includes your time." },
];

/* A Baner café with round, made-up numbers: rent ₹1,20,000, four staff ₹1,00,000, other bills ₹40,000. 35% of a ₹400 bill is food. */
export const cafe = [
  { n: 260000, prefix: "₹", label: "goes out every month", text: "Rent, four staff, electricity and gas. Full or empty, it is due." },
  { n: 260, prefix: "₹", label: "stays from a ₹400 bill", text: "Food and packaging take the rest before anything reaches you." },
  { n: 34, prefix: "", label: "bills a day to reach zero", text: "Not profit. Only zero. The money you take home starts at bill 35." },
];

export const keepStaff = [
  { title: "Pay on the same date", text: "Every month, without excuses." },
  { title: "Respect in public", text: "Never scold in front of a customer." },
  { title: "Teach the next job", text: "Let a salesperson learn stock, and a helper learn to cook." },
  { title: "Show the next step", text: "\"In one year, if you do this, you become that.\"" },
  { title: "Reward what they can see", text: "A fair incentive on a result they can count." },
];

export const search = {
  weak: { name: "Shop A", reviews: 8, last: "Last review 2 years ago", note: "No timings, one blurred photo" },
  strong: { name: "Shop B", reviews: 150, last: "Last review 2 days ago", note: "Timings, menu and 20 photos" },
  fixes: ["Complete your Google profile: category, timings, photos, phone", "Ask happy customers for a review, at the right moment", "Reply in Marathi, English and Hindi"],
};

export const mistakes = [
  { glyph: "₹", title: "Signing a lease for the crowd", text: "A busy road doesn't mean buyers for your product. Work out the break-even on the rent before you sign." },
  { glyph: "2", title: "Copying the café next door", text: "The newest copy wins for a while. Then everyone cuts prices." },
  { glyph: "1", title: "One big customer", text: "When that customer pays late or leaves, the whole unit shakes. Decide the most any one customer should be." },
  { glyph: "EN", title: "Only English online", text: "Many people in the city prefer Marathi. One simple Marathi message builds trust quickly." },
  { glyph: "365", title: "Festivals treated as normal", text: "Ganeshotsav, Diwali and weddings can decide the year. Plan stock, staff and cash months before." },
];

export const puneFacts = [
  { big: "Pune University", small: "Where Sagar did his BCS and MCS" },
  { big: "TiE Pune", small: "Charter member, and a speaker at TiECon Pune 2025" },
  { big: "Junnar", small: "Pune district, where he grew up" },
];

export const puneFaqs: Faq[] = [
  { q: "Do I have to be in Pune to join?", a: "No. The courses are online and the mentorship includes calls. This page is for owners who prefer a coach who knows the city." },
  { q: "My business is in PCMC or Hinjewadi. Is that fine?", a: "Yes. Pimpri-Chinchwad and Hinjewadi owners face the same rent, hiring and competition problems." },
  { q: "Do you work with manufacturers in Chakan and Bhosari, or only shops?", a: "Both. A manufacturer looks more at working capital and how much depends on one customer. The habit of checking numbers every week is the same." },
  { q: "Is the coaching in Marathi or English?", a: "Marathi. Words like EMI, GST and cash flow stay in English, the way Pune shopkeepers say them." },
  { q: "My business is very small. Is mentorship too early?", a: "If you are still testing an idea or earning less than a few lakh a year, start with Business 1.0. Mentorship helps more once there is turnover, a few staff and real numbers to review.", link: { label: "See Business 1.0", href: "/courses/business-1.0" } },
  { q: "Can I meet Sagar in person in Pune?", a: "Write to the team with your area and your business, and they will tell you what is possible for the current batch.", link: { label: "Write to the team", href: "/contact" } },
  { q: "How do I judge any business coach in Pune?", a: "Ask whether he will look at your rent, salaries and sales before advising you, what the full fee is with GST, and whether you can call an owner from an earlier batch. Walk away from guaranteed income or pressure to pay the same day." },
  { q: "Which offices and networks in Pune can help a small business?", a: "The District Industries Centre in Pune handles applications for CMEGP and other state schemes. TiE Pune and MEDC hold events where you can meet other owners. For registrations such as Udyam, Shop Act, GST and FSSAI, use the official government portals.", link: { label: "Find your district office", href: "/schemes/dic" } },
  { q: "What are the warning signs of a bad coach?", a: "Be careful if someone promises guaranteed income or ten times growth in 90 days, or asks you to pay on the same day. Long motivational talks with no worksheets and no follow-up are another sign. A good coach will also tell you when your problem is outside what they can help with." },
  { q: "What should I bring to the first meeting?", a: "Your monthly rent, your salary bill and the sales of the last three months. That is enough to begin working out which problem to fix first." },
  { q: "How do I know if my shop can afford its rent?", a: "Add up everything you pay each month whether customers come or not. Then see how much is left from one average bill after the cost of goods. Divide the first number by the second, and you will know how many bills you need every month before you earn anything." },
  { q: "Can both generations of a family join the mentorship together?", a: "Mention it in your application, along with who takes which decisions today. The team will tell you what is possible for that batch." },
];
