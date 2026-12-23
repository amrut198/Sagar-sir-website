/* Copy from content/pages/events.md. GEF Pune 2027 was checked on gefofficial.com on 22 December 2026: dates, venue, pass price and Sagar's role.
   Left out until confirmed: hosting fees, travel and notice period, refund rules, group sizes, and links to pages the site does not have yet. */
import type { Faq } from "@/components/course-page/types";
import { crimson, silver } from "@/components/home/sections/data";

/* The page stops showing this event by itself once `ends` has passed. */
export const nextEvent = {
  name: "Global Entrepreneurs Forum",
  short: "GEF Pune 2027",
  days: ["15", "16", "17"],
  month: "January 2027",
  dates: "15 to 17 January 2027",
  starts: "2027-01-15",
  ends: "2027-01-17",
  venue: "The Orchid Hotel, Balewadi",
  city: "Pune",
  fee: 9500,
  href: "https://gefofficial.com/register",
  facts: [
    { label: "Where", value: "The Orchid Hotel, Balewadi, Pune" },
    { label: "Delegate pass", value: "₹9,500" },
    { label: "Format", value: "Forum, with talks from several speakers" },
    { label: "Organiser", value: "Global Entrepreneurs Forum. Sagar is co-convenor." },
  ],
};

export const formats = [
  { name: "Workshop", img: "satara-04", pos: "60% 50%", what: "A small or medium group. You work on your own business with worksheets.", why: "Come to fix one problem, such as pricing or cash flow." },
  { name: "Meetup", img: "conclave-05", pos: "50% 30%", what: "A small, informal evening. A short session first, then open conversation.", why: "Come to meet other owners and share problems." },
  { name: "Forum", img: "conclave-06", pos: "50% 40%", what: "A larger event with talks and panels from several speakers.", why: "Come to hear how founders from other regions think about growth." },
  { name: "College session", img: "reci-07", pos: "50% 60%", what: "A talk or a structured programme for students.", why: "Host one if you want your students to hear about running a business in Marathi, from someone who does it." },
];

export const past = [
  { place: "Dubai", line: "Global Entrepreneurs Conclave, 2025", img: "conclave-10", pos: "50% 60%", href: "/gallery#conclave", span: "lg:col-span-7 lg:row-span-2" },
  { place: "Satara", line: "A one-day session on the entrepreneurship mindset, January 2026", img: "satara-02", pos: "50% 60%", href: "/gallery#satara", span: "lg:col-span-5" },
  { place: "NMIET", line: "With college students, March 2026", img: "reci-06", pos: "50% 35%", href: "/gallery#colleges", span: "lg:col-span-5" },
  { place: "MEA Expo", line: "Owners and visitors at the Sagar Babar stand", img: "mea-04", pos: "50% 30%", href: "/gallery#more", span: "lg:col-span-12 lg:h-[24rem]" },
];

export const judge = [
  {
    word: "Go",
    palette: silver,
    lead: "It will be useful if",
    signs: ["It is about one problem you have right now", "You will work on your own numbers", "The room is owners at a similar stage", "There is time for your questions", "You leave with something written down"],
  },
  {
    word: "Skip",
    palette: crimson,
    lead: "Stay at your shop if",
    signs: ["The main promise is that you will earn lakhs", "It is free, but the last hour is a hard sell", "You must pay for a “guaranteed” loan or subsidy", "The speakers have never run a business", "Nobody can tell you the agenda"],
  },
];

export const question = [
  { part: "Your business", short: "Business", at: "07", say: "I run a tiffin service in Kothrud with about 40 regular customers." },
  { part: "The number that worries you", short: "Number", at: "14", say: "About a third of them pay late every month." },
  { part: "What you tried", short: "Tried", at: "21", say: "I remind them on WhatsApp, but it feels awkward." },
  { part: "The decision", short: "Decision", at: "30", say: "Should I move everyone to monthly advance payment, even if some leave?" },
];

export const host = {
  who: ["business owners", "college students", "our association’s members", "our employees"],
  topic: ["cash flow", "pricing", "selling without discounts", "planning a business", "starting up"],
  language: ["Marathi", "English", "a mix of Marathi and English"],
  checks: ["One clear audience", "One specific topic", "Tables, a projector and a working mic", "A poster with no income promises"],
};

export const evFaqs: Faq[] = [
  { q: "Are events free?", a: "Some meetups may be free. Workshops are usually paid. Each listing shows the fee before you register." },
  { q: "Are events in Marathi?", a: "Most sessions for business owners are in Marathi. Forums and college events may be in English or a mix." },
  { q: "Do I need to have bought a course to attend?", a: "No. Events are open to anyone who registers, unless a listing says it is only for course learners or mentorship participants." },
  { q: "My business is very small. Will I feel out of place?", a: "No. The room usually has owners at your stage. You do not need to dress formally or speak English, and nobody will ask for your turnover in public." },
  { q: "Will there be a business meetup near me if Pune is too far?", a: "It depends on organisers and venues in each city. The best route is to find a local association or college that is willing to host, and send a request together.", link: { label: "Write to us", href: "/contact" } },
  { q: "Can I record the session on my phone?", a: "Please ask the organiser first. Owners often share real numbers in the room, and recording without permission breaks their trust." },
  {
    q: "Do events replace the mentorship batch?",
    a: "No. An event is only a day or a few. The 6-month mentorship has six sessions with one-on-one time in each, and weekly review calls, so it follows your progress.",
    link: { label: "Compare with mentorship", href: "/mentorship" },
  },
  { q: "I have registered but cannot come. What should I do?", a: "Please write to the organiser named on the listing as early as you can. The rules for refunds and for giving your seat to someone else depend on who is running the event, so read them before you pay." },
  { q: "Are there events for women running home businesses?", a: "Some events are planned for one group, and the listing will say so. Sessions for women with home businesses usually cover pricing, registration, and how to move from selling to friends and neighbours to having regular paying customers." },
  { q: "My turnover is above ₹1 crore. Will a workshop still help me?", a: "It depends on the topic. Owners at your stage usually need help with team, systems and larger amounts of cash, and those sessions are normally held in smaller groups. If you want regular help and not a single day, look at the mentorship." },
  { q: "How do you choose the topics?", a: "From the questions owners ask. When the same problem comes up in the question time in one city after another, it is a good sign that it should be the next session or video." },
  { q: "What should I bring with me?", a: "Bring a notebook, your last few months of sales if you have them, and one clear question. If it is a workshop, bring the numbers it asks for, even if they are rough." },
  { q: "Can I bring my partner or an employee?", a: "Yes, if they register too. It often helps when two people from the same business attend, because they can discuss what to change on the way home." },
];
