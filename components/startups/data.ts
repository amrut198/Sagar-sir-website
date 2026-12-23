/* Copy from content/pages/business-coach-for-startups.md. The software, valuation and funding figures are made-up examples and are labelled so on the page.
   Left out until confirmed: investor introductions, a founder testimonial, scheme and DPIIT rules, and links to pages the site does not have yet. */
import type { Faq } from "@/components/course-page/types";

/* Six kinds of proof, weakest first. The captions say where each photo was taken, so nobody in it is taken for a customer. */
export const proof = [
  {
    name: "Only talk",
    note: "Nice to hear, but nobody has paid yet",
    img: "/images/gallery/conclave-02.webp",
    pos: "42% 60%",
    caption: "Photo: Global Entrepreneurs Conclave, Dubai",
    steps: [
      { step: "They like the idea", say: "“Sounds useful!”" },
      { step: "They leave a number", say: "“Call me when you start.”" },
      { step: "They try it free", say: "“I am using it.”" },
    ],
  },
  {
    name: "Real money",
    note: "People are spending on it",
    img: "/images/gallery/mea-04.webp",
    pos: "68% 20%",
    caption: "Photo: the Sagar Babar stand at the MEA Expo",
    steps: [
      { step: "They pay once", say: "“Here is the money.”" },
      { step: "They pay again", say: "“Same again next month.”" },
      { step: "They bring others", say: "“My friend wants it too.”" },
    ],
  },
];

export const weeks = [
  { head: "Fill one page", text: "Write the one customer and the one problem you are solving.", img: "/images/msme/reports.webp", pos: "50% 45%" },
  { head: "Talk to twenty", text: "Ask how they handle the problem today, and what they pay for it.", img: "/images/gallery/reci-06.webp", pos: "45% 40%" },
  { head: "Make the simplest version", text: "A sample, a demo, a WhatsApp catalogue or a small pilot.", img: "/images/women/sewing.webp", pos: "50% 50%" },
  { head: "Ask for the money", text: "Try to get five paying customers or advance orders.", img: "/images/msme/calculator.webp", pos: "50% 45%" },
];

/* Software for kirana shops, a made-up example: ₹499 a month, 12 months, 80% margin, ₹3,000 to win each shop. */
export const unit = { price: 499, months: 12, margin: 0.8, cost: 3000, target: 3 };
export const fixes = [
  { id: "stay", label: "Keep shops for 18 months, not 12", months: 18 },
  { id: "price", label: "Add useful features, charge ₹699", price: 699 },
  { id: "sell", label: "Sell through distributors, ₹1,800 a shop", cost: 1800 },
] as const;

export const moments = ["Not yet", "Yes, every month", "Yes, and I must grow fast"] as const;
/* `suits` lists the answers above that a source fits. `keep` appears only where part of the company is sold; both shares are made-up examples. */
export const funding: { name: string; give: string; fits: string; suits: number[]; img: string; pos: string; keep?: number }[] = [
  { name: "Savings and sales", give: "Nothing. Growth may be slower.", fits: "You can reach paying customers with little money.", suits: [0, 1], img: "/images/women/needle.webp", pos: "50% 55%" },
  { name: "Family and friends", give: "Usually little or no share. You risk the relationship.", fits: "The amount is small and written down.", suits: [0], img: "/images/women/mehndi.webp", pos: "50% 50%" },
  { name: "Grants and schemes", give: "No share, but paperwork and conditions.", fits: "You qualify. Check the official portals.", suits: [0, 1], img: "/images/gallery/reci-04.webp", pos: "40% 100%" },
  { name: "Bank loan", give: "No share. You repay it with interest.", fits: "Your sales are steady enough to pay EMIs.", suits: [1], img: "/images/msme/bills.webp", pos: "50% 50%" },
  { name: "Angel investor", give: "₹50 lakh into a company valued at ₹2 crore buys 20% of it.", fits: "You have early sales and need money to grow faster.", suits: [2], img: "/images/gallery/conclave-01.webp", pos: "30% 0%", keep: 80 },
  { name: "Venture capital", give: "The next investor takes 25%, so your 80% becomes 60%.", fits: "Your model is proven and the market is large.", suits: [2], img: "/images/gallery/conclave-10.webp", pos: "50% 60%", keep: 60 },
];

export const talks = [
  { id: "N8uEJzJ8r84", name: "Samir Palnitkar", line: "How to build a startup: mindset, profit, sales and AI" },
  { id: "N7OJhneW2BA", name: "Ashish Achlerkar", line: "From Nagar to a business in America" },
  { id: "MNBSxvriNJg", name: "Atul Shirodkar", line: "Born in a slum, now in real estate" },
  { id: "WWqDrADNlZE", name: "Vinod Jadhav", line: "13 years in a job, then a brand in Dubai" },
];

export const suFaqs: Faq[] = [
  { q: "Startup kasa suru karava?", a: "Start with a customer. Put the idea on one page, talk to 20 people who have the problem, make the simplest version you can sell, and ask for money.", link: { label: "See the Business Canvas course", href: "/courses/business-canvas" } },
  { q: "Will you invest in my startup?", a: "No. I coach founders and do not fund them. If I think your idea is not ready for investors, I will tell you why." },
  { q: "Am I building a startup or a small business?", a: "A small business aims for early profit and steady growth, usually with your own money and bank loans. A startup, in the investor sense, aims to grow very fast in a large market and usually sells part of the company to do it. Neither is better, but the plan for money and hiring is different." },
  { q: "What should co-founders agree on first?", a: "Settle these in writing in the first month: how the shares are split and why, how shares are earned over time, who decides what, how much time each person gives, and what happens if someone leaves. Then ask a lawyer to turn it into a founders’ agreement." },
  { q: "I am a student. Is this for me?", a: "Yes. You can work through the ₹499 Business Canvas course between lectures and use your campus as the first test market." },
  { q: "My startup is in tech. Will this apply?", a: "Yes. An app also needs a customer, a price and a cost for each sale. Technology is also my own field." },
  { q: "How do I choose a mentor, incubator or programme?", a: "Ask what exactly you will get, whether the mentors have built companies, what it costs in fees or shares, and whether you can speak to two past participants. Be careful if a programme charges a large fee and promises investor funding. Nobody can guarantee that." },
  { q: "What do CAC and LTV mean?", a: "CAC is what you spend on marketing and sales to win one paying customer. LTV is the profit one customer brings you for as long as they stay. As a rough rule, a subscription business is healthy when LTV is at least three times CAC." },
  { q: "What is DPIIT recognition, and do I need it?", a: "It is a recognition from the central government for companies that meet its definition of a startup. Several benefits and some funding schemes ask for it. The conditions change, so please check them on the official portal before you apply." },
  { q: "How long before I know if my idea works?", a: "Give it four weeks of proper testing. If nobody pays by then, you have still learned something, and you can change the customer, the price or the product and test again." },
];
