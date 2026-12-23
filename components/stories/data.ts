/* Copy from content/pages/case-studies.md and podcast.md. No learner case study is finished yet (interviews and written consent are pending),
   so learners appear only through their published reviews. Founders are podcast guests, not course students. */
import type { Faq } from "@/components/course-page/types";

export const hero = {
  title: "Marathi Entrepreneur Success Stories",
  sub: "Founders who came from a slum, a salary or a small town. Owners who run a consultancy, an agency, a farm and a home kitchen. See where they began, and pick one step for your own business.",
  from: [
    { who: "Atul Shirodkar", a: "a slum", b: "real estate" },
    { who: "Vinod Jadhav", a: "a 13-year job", b: "own business" },
    { who: "Dr. Prasad Pradhaan", a: "₹1 crore", b: "₹1,000 crore" },
    { who: "Ashish Achlerkar", a: "Ahilyanagar", b: "the USA" },
    { who: "Sunil Kulkarni", a: "India", b: "Japan" },
  ],
};

/* Pull lines are exact words from each learner's review. */
export const learnerLines: Record<string, { pull: string; like: string; next: { label: string; href: string } }> = {
  "Rishikesh Mane": { pull: "It gave me a clear vision for growth", like: "You sell your time and expertise", next: { label: "See Business 1.0", href: "/courses/business-1.0" } },
  "Rohan Deshmukh": { pull: "Gave me a new perspective", like: "You depend on a few clients", next: { label: "See Sales & Marketing", href: "/courses/sales-marketing" } },
  "Datta Dhige": { pull: "Directly benefited my business", like: "Seasons and market prices decide your year", next: { label: "See Business 1.0", href: "/courses/business-1.0" } },
  "Vanita Kanade": { pull: "Direction for growing my business", like: "You sell from home to people you know", next: { label: "See Business Canvas", href: "/courses/business-canvas" } },
};

export const founders = [
  { name: "Atul Shirodkar", role: "First-generation entrepreneur", before: "Grew up in a slum", after: "Real estate", ask: "What does your own background give you that a comfortable start would not?" },
  { name: "Vinod Jadhav", role: "Entrepreneur", before: "13 years in a job", after: "Own business", ask: "What must be true, in savings and in your test business, before you resign?" },
  { name: "Dr. Prasad Pradhaan", role: "Founder", before: "₹1 crore company", after: "₹1,000 crore", ask: "Which decisions still come only to you, and who could take one tomorrow?" },
  { name: "Ashish Achlerkar", role: "Entrepreneur in the USA", before: "Ahilyanagar", after: "Built in the USA", ask: "Which of your habits from home would help you in a new market?" },
  { name: "Sunil Kulkarni", role: "CEO, Fidel Softech", before: "A company in India", after: "Clients in Japan", ask: "What would a very demanding client want you to improve first?" },
];

export const readIt = [
  { title: "Is it like mine?", text: "A consultancy's path won't fit a vegetable business. Take the principle, not the steps." },
  { title: "What else happened?", text: "A festival season or a new road can help too." },
  { title: "How long did it take?", text: "Small businesses usually change in months, not days." },
  { title: "What did it cost?", text: "Time, money, or customers lost when prices went up." },
  { title: "What will I do first?", text: "Write one action for your own shop before you close the page." },
];

export const rules = [
  { tag: "Approved", title: "The owner reads it first", text: "Every word and every number is approved in writing before it goes live." },
  { tag: "Complete", title: "Failures stay in", text: "If a step did not work, the story says so." },
  { tag: "Dated", title: "No number without a time", text: "A before and an after always come with the months between them." },
  { tag: "Honest", title: "Never \"typical\"", text: "One owner's result is not shown as what everyone gets." },
];

export const send = ["Your business and your town", "The problem you started with", "What changed, even if it is small"];

export const stFaqs: Faq[] = [
  { q: "Are the founders on this page Sagar's students?", a: "No. The five founders are guests from his podcast, Conversations That Matter. The four learners are people who took his course and reviewed it." },
  { q: "Will I get the same result?", a: "Don't read any story as a typical result. It depends on your business, your market and how regularly you apply what you learn.", link: { label: "Read the disclaimer", href: "/disclaimer" } },
  { q: "What is the difference between a review and a case study?", a: "A review is a few lines about how the course felt to a learner. A case study is the full account: the problem, what the owner changed, how long it took and what happened, with figures the owner approves." },
  { q: "Who checks the numbers in a case study?", a: "The owner checks them against their own records, and we publish only what the owner shares and approves. We do not audit businesses." },
  { q: "My result is small. Can I still be featured?", a: "Yes. A tiffin service that goes from 15 to 30 regular customers is a useful story. So is a change that did not work, if you can say why." },
  { q: "Can I give the interview in Marathi?", a: "Yes. Tell it in the language you run your business in, and the story is written from that." },
  { q: "Course or mentorship: what should I start with?", a: "If you can apply worksheets on your own, start with a course. If you need someone to look at your numbers every week, look at the mentorship.", link: { label: "Compare all programs", href: "/programs" } },
  { q: "Can I talk to an owner from one of these stories?", a: "Only if that owner has agreed. Some are happy to speak to other learners, and some prefer to keep it private. Write to us with the name and what you want to ask, and we will check with them." },
  { q: "Why do some stories have no turnover figure?", a: "Many owners do not want their turnover on the internet, and that is reasonable. In that case the story uses something else they are comfortable with, such as the number of regular customers or the size of the team." },
  { q: "How recent are the stories?", a: "Every full case study will carry the date of the interview, so you can see how old the information is." },
  { q: "What should I send if I have no proper records?", a: "A sales notebook, a monthly total or a count of regular customers is enough to begin the conversation. If you have nothing written down for the earlier period, tell us that too, and the story will say it." },
  { q: "Which story should I read first?", a: "Choose by stage before trade. A tiffin service and a consultancy that both earn ₹5 lakh a year usually have more in common than two consultancies of very different sizes." },
];
