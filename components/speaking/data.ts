/* Copy from content/pages/speaking.md. The TEDxPune and Josh Talks videos were found on YouTube on 22 December 2026.
   Left out until confirmed: fees, travel policy, minimum notice, recording terms, named clients, and links to pages the site does not have yet. */
import type { Faq } from "@/components/course-page/types";
import type { Video } from "@/components/videos/data";

export const talks: { stage: string; title: string; video: Video }[] = [
  { stage: "TEDxPune", title: "MBA, Meet Kirana: India’s streetwise curriculum for the next billion", video: { id: "seVMcaoQ5JA", title: "MBA, Meet Kirana at TEDxPune", len: "12:00" } },
  { stage: "Josh Talks Marathi", title: "A longer talk in Marathi, told in his own words", video: { id: "2gl4zdZQOlE", title: "Sagar Babar on Josh Talks Marathi", len: "22:38" } },
];

export const stagesSpoken = [
  { name: "TEDxPune", role: "Speaker" },
  { name: "TiECon Pune", role: "Speaker, 2025" },
  { name: "MachineCon", role: "Singapore, 2019" },
  { name: "MEDC", role: "Heads the AI and IT sector" },
  { name: "Global Entrepreneurs Forum", role: "Co-convenor" },
  { name: "Josh Talks", role: "Speaker" },
  { name: "MachineCon GCC Summit", role: "Speaker" },
  { name: "Launchpad MiddleEast", role: "Co-host, Dubai" },
  { name: "The American Bhau Show", role: "Guest" },
];

export const audiences = ["Business owners", "Students", "Employees", "Industry forums"] as const;
export type Audience = (typeof audiences)[number];

export type Topic = { title: string; line: string; outline: string[]; take: string; best: string; fits: Audience[] };
export const topics: Topic[] = [
  {
    title: "Building Businesses That Last",
    line: "Many small businesses stop growing after a few good years, and some that grow fast still shut down. This talk looks at what the lasting ones do differently.",
    outline: ["Mindset: own the outcome", "Foundation: know your numbers, customer and cash", "Execution: weekly reviews and simple systems"],
    take: "A one-page self-check for their business",
    best: "Business associations, chambers of commerce, MSME events",
    fits: ["Business owners", "Industry forums"],
  },
  {
    title: "From Zero to ₹2 Crore",
    line: "For people who have an idea and do not know what to do first. It takes them through the idea, research, niche, investment and cash, in the order they will meet them.",
    outline: ["Test demand before spending savings", "Pick a niche small enough to win", "Why the cash plan comes before the logo"],
    take: "A checklist to test an idea in 30 days",
    best: "Colleges, incubators, first-time founders",
    fits: ["Students"],
  },
  {
    title: "Why Profitable Businesses Run Out of Cash",
    line: "A month can end with a profit on paper and nothing in the bank. This talk explains why, with simple numbers that any shop owner can follow.",
    outline: ["How a profitable month ends with an empty account", "The gap between selling and getting paid", "A 90-day cash plan on one sheet"],
    take: "A cash-flow sheet they can fill in that week",
    best: "MSME owners, traders, bank and NBFC customer events",
    fits: ["Business owners"],
  },
  {
    title: "Sell Anything to Anyone",
    line: "Many owners would rather do the work than sell it. This is practical selling for people who do not think of themselves as salespeople.",
    outline: ["Selling is helping a customer decide", "The five most common objections", "Follow-up, where most sales are lost"],
    take: "A follow-up routine and an objection script",
    best: "Retail and service businesses, sales teams",
    fits: ["Business owners", "Employees"],
  },
  {
    title: "From Job to Business",
    line: "How to plan the move while you still draw a salary, so that your family is not worried and you are not guessing.",
    outline: ["Questions to answer before resigning", "Test the business on weekends", "When to leave, and when not to"],
    take: "A “ready to resign?” checklist",
    best: "Corporate employee groups, alumni networks",
    fits: ["Employees"],
  },
  {
    title: "AI for Small Business Owners",
    line: "Everybody is talking about AI, and most owners do not know where to begin. This talk covers what it can and cannot do today for a shop, an agency or a small manufacturer.",
    outline: ["Where AI saves time right now", "Where it makes mistakes", "A simple test before paying for any tool"],
    take: "Three tasks to try with free tools",
    best: "Tech events, industry forums, chambers of commerce",
    fits: ["Business owners", "Industry forums"],
  },
  {
    title: "MBA, Meet Kirana",
    line: "A kirana owner knows things about customers and credit that no classroom teaches. This talk, built on his TEDxPune one, asks what the two can learn from each other.",
    outline: ["What kirana owners know about customers and credit", "What management education adds", "Why new businesses need both"],
    take: "Three questions to ask a shopkeeper nearby",
    best: "Management colleges, academic conferences",
    fits: ["Students", "Industry forums"],
  },
];

export const lives = [
  { big: "IBM", text: "He spent about ten years with IBM in the USA and the UK. Employees and final-year students who are choosing between a job and a business will want to ask him about it." },
  { big: "100+ clients", text: "He co-founded Comsense Technologies in 2014. Owners can ask him about hiring, pricing and customers who pay late, because he deals with these himself." },
  { big: "Chief AI Officer", text: "AI is his daily work at Comsense. When someone asks which tool is useful and which is a waste of money, the answer comes from there." },
  { big: "5,000+ learners", text: "He has taught business in Marathi to more than 5,000 people. He is used to explaining cash flow to people who have never studied commerce." },
];

/* `from` and `to` are percentages of the 90-minute scale; the workshop runs past it. */
export const formats = [
  { name: "Keynote", time: "30 to 45 min", from: 33, to: 50, best: "Conferences and opening sessions" },
  { name: "Panel or fireside chat", time: "30 to 60 min", from: 33, to: 67, best: "Forums with several speakers" },
  { name: "Talk with Q&A", time: "60 to 90 min", from: 67, to: 100, best: "Colleges, associations, companies" },
  { name: "Workshop", time: "Half or full day", from: 100, to: 100, best: "Owners who will work on their own numbers" },
];

export const steps = [
  { when: "First", what: "Send your request", text: "Write to us as early as you can with the date, the city and who will be in the room." },
  { when: "3 to 4 weeks before", what: "A short briefing call", text: "We agree the topic, format and language." },
  { when: "1 to 2 weeks before", what: "Share the plan", text: "Final schedule, venue details and sound setup." },
  { when: "On the day", what: "Sound check, then the talk", text: "Keep at least 15 minutes for questions." },
  { when: "A week after", what: "Ask one question", text: "“What did you do differently because of the session?”" },
];

export const languages = ["Marathi", "English", "A mix of both"];

export const spFaqs: Faq[] = [
  { q: "Can the talk be changed for our audience?", a: "Yes. Tell us who will be there and what you want them to leave with. Most talks are adjusted for each audience, and we can plan a topic that is not on the list." },
  { q: "Which languages does Sagar speak in?", a: "Marathi, English, or a mix of both." },
  { q: "What is the fee?", a: "It depends on the format, the location and the audience. Send us these details in your request and ask for the fee." },
  { q: "Can Sagar come to a college in a small town?", a: "Yes, please ask. Business education matters at least as much outside the big cities. Tell us the location and we will work out the logistics." },
  { q: "Do you do online sessions?", a: "Yes, online talks and workshops are possible. For a workshop, meeting in person is better if you can." },
  { q: "Can we record the talk?", a: "Please mention it in your request, and tell us where you plan to share the recording." },
  { q: "We need more than one session for our students. Is that possible?", a: "Yes. A structured programme may suit you better than separate talks. Tell us which year the students are in.", link: { label: "Write to us", href: "/contact" } },
  { q: "Will Sagar sell his courses from the stage?", a: "No. If you agree, he may mention the free resources for a minute at the end, because people often ask where they can continue learning." },
  { q: "How early should we write to you?", a: "As early as you can. The briefing call usually happens three to four weeks before the event, and we share the final schedule and hall details one to two weeks before." },
  { q: "We want a topic that is not on your list. Can you do it?", a: "Tell us who the audience is and what they should be able to do afterwards. Topics from the courses, such as choosing a niche, building a team or serving customers well, can be turned into a talk." },
  { q: "Do you speak to school students or only colleges?", a: "Most sessions for students are at colleges and incubation centres. If you are from a school, write to us with the age group and what you have in mind, and we will tell you honestly whether it is a good fit." },
  { q: "What do you need in the hall?", a: "A projector, a clicker, a microphone that has been tested and somebody who knows how to switch everything on. For a workshop we also need tables, chairs that can be moved, and printed worksheets." },
  { q: "Can he be part of a panel, or only speak alone?", a: "He does both. For a panel or a fireside chat, send us the names of the other speakers, the questions you have in mind and who will moderate. Thirty to sixty minutes is usual." },
  { q: "Can we use his photo and bio on our poster?", a: "Yes, once the talk is confirmed. The media page has photos, logos and a bio in three lengths. Please do not write anything on the poster that promises income or success." },
  { q: "We have a small budget. Should we still write?", a: "Yes, please write. Tell us your budget, the audience and the city in the first message, and we will say what is possible. An online session may be a good choice if travel is a problem." },
];
