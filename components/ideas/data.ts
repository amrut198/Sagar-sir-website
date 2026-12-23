/* Content: content/pages/business-ideas.md. The ten ideas and their warnings are from the file. The five other ideas come from its FAQ and its examples.
   The file sends every situation to a separate list page; those pages are not built, so each situation opens in place. Which ideas fit which situation
   is our own judgement, to be confirmed. The masala unit and the three people are made-up examples. Left out: links to idea, licence, scheme and problem pages. */
import type { Faq } from "@/components/course-page/types";

/* Four ideas for each situation, chosen by us. Every idea appears at least once. */
export const situations: { k: string; note: string; picks: string[]; img: string; pos: string }[] = [
  { k: "No Money, Only a Skill", note: "Your cost is time, a phone and some travel. Students can begin here too.", picks: ["Tuition", "Design and Video Work", "Repair Service", "Consulting"], img: "/images/course-linkedin.webp", pos: "46% 18%" },
  { k: "Small Savings", note: "Begin in a small way, and buy better equipment from the first sales.", picks: ["Tiffin Service", "Masala Making", "Agarbatti Making", "A Local Product, Online"], img: "/images/course-sales-marketing.webp", pos: "50% 20%" },
  { k: "Working From Home", note: "These fit around school timings and family work. Check your society’s rules first.", picks: ["Home Bakery", "Tiffin Service", "Tuition", "Masala Making"], img: "/images/course-canvas.webp", pos: "50% 20%" },
  { k: "Living in a Village", note: "Rent is lower and people know you. First ask who will buy, and at what rate.", picks: ["Dairy", "Flour Mill", "Kirana Store", "Aaple Sarkar Seva Kendra"], img: "/images/sagar-about.webp", pos: "45% 24%" },
  { k: "Keeping My Job", note: "Evenings and weekends are enough for a test. Keep the salary until the numbers are clear.", picks: ["Design and Video Work", "Tuition", "A Local Product, Online", "Home Bakery"], img: "/images/course-bundle.webp", pos: "36% 28%" },
  { k: "I Love Food", note: "Plan the FSSAI registration before the first order. Taste alone will not run a kitchen.", picks: ["Hotel", "Home Bakery", "Tiffin Service", "Masala Making"], img: "/images/course-business-1.webp", pos: "46% 20%" },
  { k: "Making a Product", note: "Making is half the work. Plan the selling before you buy a machine.", picks: ["Agarbatti Making", "Masala Making", "Home Bakery", "A Local Product, Online"], img: "/images/course-canvas.webp", pos: "50% 20%" },
  { k: "A Self-Help Group", note: "Ten people can share the work. Write down the roles and the share of money first.", picks: ["Masala Making", "Agarbatti Making", "Tiffin Service", "Flour Mill"], img: "/images/course-sales-marketing.webp", pos: "50% 20%" },
  { k: "I Can Invest More", note: "More money also means more to lose. Do all six checks before you pay a deposit.", picks: ["Kirana Store", "Medical Store", "Hotel", "Dairy"], img: "/images/course-business-1.webp", pos: "46% 20%" },
];

export const ideas = [
  { k: "Kirana Store", v: "Steady demand all year. Location and credit control decide everything.", hard: "Thin margins, and twelve hours at the counter." },
  { k: "Tiffin Service", v: "Low setup cost. Repeat customers are the whole business.", hard: "Cooking at six in the morning, on Sundays too." },
  { k: "Masala Making", v: "Easy to start at home. Packaging, trust and the same taste every time matter more than the recipe.", hard: "It is hard to stand out on a shelf." },
  { k: "Home Bakery", v: "Good for birthdays and festivals. A cake can leave more than most kitchen products.", hard: "Weekday sales are usually slow." },
  { k: "Dairy", v: "Milk sells every day. Profit depends on the cost of feed and the milk rate.", hard: "Animals need you every day, with no holiday." },
  { k: "Flour Mill", v: "A familiar business in villages and small towns, with regular customers.", hard: "Electricity and repairs eat into the income." },
  { k: "Agarbatti Making", v: "Low entry cost, and a group can share the work.", hard: "A crowded market. Selling is harder than making." },
  { k: "Medical Store", v: "Needed in every area, and customers come back to a shop they trust.", hard: "You need a drug licence and qualified staff first." },
  { k: "Aaple Sarkar Seva Kendra", v: "Service income from government work for people in your area.", hard: "It depends on authorisation and on local footfall." },
  { k: "Hotel", v: "Everybody sees it, and a good one becomes known in the whole town.", hard: "High cost. Staff and wasted food are the usual problems." },
  { k: "Tuition", v: "You sell what you already know. Begin with five students at home.", hard: "Your income stops when you stop teaching." },
  { k: "Design and Video Work", v: "Local shops need reels, posters and menus, and few have anybody to make them.", hard: "Finding the first three clients takes longer than the work." },
  { k: "Repair Service", v: "Phones, mixers, pumps or bikes. People pay quickly when something has stopped.", hard: "You must know the work well before the first customer." },
  { k: "A Local Product, Online", v: "Something good from your taluka that nobody sells online yet.", hard: "Packing, returns and advertising take a large share." },
  { k: "Consulting", v: "You know one trade deeply, for example accounts, safety or hiring, and small firms need that for a few hours a month.", hard: "People must trust your name before they pay." },
];

export const biFaqs: Faq[] = [
  { q: "Which business gives the most profit?", a: "Nobody can name one. A kirana store earns thin margins on daily sales. A home bakery may earn more from one cake, but sells few on weekdays. Pick an idea you understand, then check its numbers.", link: { label: "Use the break-even calculator", href: "/business-ideas#break-even" } },
  { q: "Which business can I start with zero investment?", a: "Service businesses, where you sell your own skill, need the least money. Tuition, design, repair and consulting are the common ones. Open “No Money, Only a Skill” on this page to see them." },
  { q: "Is it better to start part-time?", a: "Often, yes. Keeping your salary while you test an idea reduces the pressure and gives you time to learn. Decide in advance what must be true before you resign.", link: { label: "How to plan leaving a job", href: "/topics/mindset#job" } },
  { q: "Are the costs on this page exact?", a: "No. The cost sheet is an illustration, to show which lines to write. Prices change by city and over time, so collect your own quotes, and write the date on each one." },
  { q: "How long before a new business starts making money?", a: "It varies widely. Many small businesses take several months to find regular customers, and some take longer. Plan your savings for at least six months of low income, and treat earlier profit as a bonus." },
  { q: "Can I try two ideas at the same time?", a: "You can test two ideas in a small way for a few weeks, to see which one gets a better response. Running two full businesses usually means that both get half of your attention. Pick one when the test is over." },
  { q: "Should I take a loan for my first business?", a: "Only after you have tested the idea and know your break-even point. A loan for an untested idea turns a small risk into a large one." },
];
