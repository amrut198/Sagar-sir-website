/* Copy from content/pages/problems.md. The sweet shop, the garage and its amounts are made up and labelled so.
   The content links to about 40 problem pages that the site does not have, so each problem opens the section or tool that answers it today. */
import type { Faq } from "@/components/course-page/types";

export const prFaqs: Faq[] = [
  { q: "I have several problems at once. Where do I start?", a: "Write what each one costs you in a month. Then take the most expensive one that you can act on yourself. If two are close, choose the one for which you need nobody’s permission." },
  { q: "Can I solve a sales problem by spending more on ads?", a: "Sometimes. But if nobody calls people back, or the offer is not clear, more ads will bring more of the same result at a higher cost. Correct the process first." },
  { q: "How long does it take to see a change?", a: "Answering enquiries faster or collecting old dues can show in your numbers within two to four weeks. Changes in price, team or systems usually take a few months. Watch one number, so that you do not have to guess." },
  { q: "Are the problems different for a bigger business?", a: "Yes. A fix for a ₹10 lakh business may not suit one with ₹5 crore of sales. Our stage guides explain what changes, from the idea to above ₹10 crore.", link: { label: "Find your stage", href: "/start-here" } },
  { q: "Is the cause that this page shows always correct?", a: "No. Three questions can point to the most likely cause, and that is all. You see your business every day, and we do not. Test the cause for two weeks with one number. If the number does not move, the cause is probably somewhere else." },
  { q: "Do you save my answers or my amounts?", a: "No. The questions, the costs and the plan stay in your browser. They disappear when you close the page, so download the plan if you want to keep it." },
  { q: "Does this replace a CA or a lawyer?", a: "No. Use it to understand the problem and to prepare your questions. Decisions about tax, law and accounts need a professional who has seen your papers." },
];

export const whys = [
  { why: "Why have sales dropped?", because: "Fewer people come on weekdays." },
  { why: "Why on weekdays?", because: "Office workers now buy at a new shop near the bus stand." },
  { why: "Why do they like that shop?", because: "It is on their way, and it takes orders on WhatsApp." },
  { why: "Why does this shop not take them?", because: "Nobody has ever set it up." },
];

export const common = [
  { say: "Sales are not increasing", img: "course-sales-marketing", pos: "50% 18%", text: "Three things make a sale: how many people hear about you, how many ask, and how many of those buy. Most owners try to reach more people. The cheaper fix is often in the middle, where nobody calls back. Count your enquiries for two weeks before you spend on advertising.", href: "/topics/sales#count", link: "See where buyers drop off" },
  { say: "There is profit, but no cash", img: "course-canvas", pos: "50% 18%", text: "Your profit may be on the shelf as stock, or with a customer as udhari. The year looks good on paper, and salaries are still late. Begin with a weekly list of who owes you money, and since when.", href: "/topics/finance#profit-and-cash", link: "Profit and cash, side by side" },
  { say: "Customers say we are expensive", img: "course-linkedin", pos: "50% 14%", text: "They usually mean, “I do not see why you cost more.” If you cut the price, you earn less from everybody, even from those who were happy to pay. Explain the difference first.", href: "/topics/sales#objections", link: "Replies to five objections" },
  { say: "Good people leave", img: "sagar-about", pos: "50% 18%", text: "It is rarely only about salary. More often nobody told them what was expected, nobody trained them, and they could not see what comes next.", href: "/topics/team#why-they-leave", link: "Why good people leave" },
  { say: "Everything stops without me", img: "course-bundle", pos: "50% 20%", text: "You were good at everything, so everything comes to you. Write down one routine task, give it to one person, and check the result once a week.", href: "/topics/operations#three-day-test", link: "Take the three-day test" },
];

export type Item = { name: string; href: string; words?: string };
export const areas: { name: string; items: Item[] }[] = [
  { name: "Sales", items: [
    { name: "Closing a sale", href: "/topics/sales#script", words: "convert buyer script" },
    { name: "Following up with people who asked a price", href: "/topics/sales#follow-up", words: "lead enquiry call back" },
    { name: "Answering objections", href: "/topics/sales#objections", words: "too expensive think about it" },
    { name: "Selling without a discount", href: "/topics/sales#discount", words: "bargain price" },
    { name: "Making each bill larger", href: "/topics/sales#bill", words: "upsell cross sell" },
    { name: "Selling to companies", href: "/topics/sales#companies", words: "b2b office" },
  ] },
  { name: "Marketing", items: [
    { name: "Getting found on Google", href: "/topics/marketing#google", words: "google business profile listing map" },
    { name: "Marketing in your own area", href: "/topics/marketing#nearby", words: "local society" },
    { name: "WhatsApp messages that people read", href: "/topics/marketing#whatsapp" },
    { name: "Instagram for a small shop", href: "/topics/marketing#instagram", words: "social media reels" },
    { name: "Knowing what each enquiry costs", href: "/topics/marketing#cost", words: "ads budget" },
    { name: "Getting customers through customers", href: "/topics/marketing#referrals", words: "referral word of mouth" },
  ] },
  { name: "Money", items: [
    { name: "Collecting a late payment", href: "/tools/msme-interest-calculator", words: "udhari credit recovery dues" },
    { name: "Checking the margin on what you sell", href: "/tools/shop-profit-calculator", words: "profit price break even" },
    { name: "Deciding on a loan", href: "/topics/finance#loan", words: "emi bank debt" },
    { name: "Finding where money leaks", href: "/topics/finance#leaks", words: "expenses waste cost" },
    { name: "Reading your numbers every month", href: "/topics/finance#monthly-review", words: "accounts bookkeeping" },
    { name: "Writing a price that customers trust", href: "/templates/quotation-format", words: "quotation estimate" },
  ] },
  { name: "Team", items: [
    { name: "Knowing when to hire", href: "/topics/team#when-to-hire", words: "first employee staff" },
    { name: "Choosing the right person", href: "/topics/team#choosing", words: "interview hiring" },
    { name: "Training in the first 30 days", href: "/topics/team#first-30-days", words: "new staff" },
    { name: "Handing work over", href: "/topics/team#delegation", words: "delegate" },
    { name: "Salary and incentive", href: "/topics/team#salary", words: "pay wages" },
    { name: "Family members in the business", href: "/topics/team#family", words: "dispute brother father partner" },
  ] },
  { name: "Daily work", items: [
    { name: "Writing down how a task is done", href: "/topics/operations#sop", words: "sop process system" },
    { name: "Too much stock, or too little", href: "/topics/operations#stock", words: "inventory" },
    { name: "Fewer defects and returns", href: "/topics/operations#quality", words: "quality mistakes" },
    { name: "Suppliers who are late", href: "/topics/operations#suppliers", words: "vendor" },
    { name: "Handling complaints", href: "/topics/operations#complaints", words: "angry customer service review" },
    { name: "Opening a second branch", href: "/topics/operations#second-branch", words: "expand" },
  ] },
  { name: "Starting and deciding", items: [
    { name: "Fear of starting", href: "/topics/mindset#fear", words: "risk confidence" },
    { name: "Leaving a job", href: "/topics/mindset#job", words: "resign side business" },
    { name: "Choosing between ideas", href: "/topics/startup#ideas", words: "business idea" },
    { name: "Making a hard decision", href: "/topics/mindset#decisions" },
    { name: "Coming back after a setback", href: "/topics/mindset#setback", words: "failure loss" },
    { name: "Two partners who disagree", href: "/templates/partnership-deed", words: "dispute agreement" },
  ] },
];

export const signs = [
  ["You pay suppliers late more than once.", "A cash problem has gone from uncomfortable to serious."],
  ["Family money or your own card pays the salaries.", "The house is now running the business, and it cannot do that for long."],
  ["Your best customer has gone quiet.", "Regular customers rarely complain before they leave. Call them and ask."],
  ["Two good people leave within a few months.", "One can be personal. Two is a pattern."],
  ["You do not want to look at the numbers.", "If you avoid the bank balance or the credit register, that is a sign too."],
];

export const help: { when: string; who: string; first: string }[] = [
  { when: "Tax, GST or a legal notice", who: "Your CA or a lawyer", first: "Take the papers, and one page with the dates." },
  { when: "A fight between partners or family", who: "A neutral third person whom both respect", first: "Agree on what will be discussed before you meet." },
  { when: "The same problem has returned three times", who: "A mentor who can see the whole business", first: "Write what you tried, and which number did not move." },
  { when: "You cannot sleep, or you feel hopeless", who: "A doctor or somebody you trust, today", first: "The business can wait for one day. You should not." },
];
