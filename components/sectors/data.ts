/* Content: content/pages/sectors.md. The 24 playbook pages it links to are not built, so each trade has a short entry here. The themes in every entry are from the file;
   the wording of "watch" and the first step were written for this page and need Sagar's check. The three cash stories are made-up examples and are labelled so.
   Left out: links to playbook, problem, licence and compare pages. */
import type { Faq } from "@/components/course-page/types";

export type Trade = { k: string; v: string; watch: string; link?: { label: string; href: string } };
export type Group = { id: string; name: string; line: string; money: string; img: string; pos: string; alt: string; trades: Trade[] };

export const groups: Group[] = [
  {
    id: "food", name: "Food and Hospitality", line: "Lives on repeat customers, dies on wastage", img: "/images/women/dinner.webp", pos: "50% 28%", alt: "Rice, dal and vegetables served in brass bowls",
    money: "Ingredients spoil, the crowd changes with the day, and staff leave often. The owners who grow know the food cost of every plate, and keep the menu short.",
    trades: [
      { k: "Restaurants", v: "The money goes out with the leftover food and the delivery app’s commission. Cost your ten most ordered plates first.", watch: "Food cost as a share of sales", link: { label: "FSSAI fee calculator", href: "/tools/fssai-fee-calculator" } },
      { k: "Homestays and Hotels", v: "An empty room on a Tuesday is income you never get back. Plan for the quiet months while the busy ones are on.", watch: "Rooms filled on weekdays" },
      { k: "Events and Weddings", v: "One season has to pay for the whole year. Take the advance before you book a single vendor.", watch: "Advance received for each booking" },
    ],
  },
  {
    id: "retail", name: "Retail and Trade", line: "Thin margins, fast stock", img: "/images/msme/stock.webp", pos: "50% 55%", alt: "Rows of packed boxes in a large store",
    money: "A shop may earn only a little on each item. It grows by selling more often, by controlling credit, and by deciding what not to keep. Trading has a second risk: buyers who pay late.",
    trades: [
      { k: "Kirana and Retail", v: "Cash sleeps on the back shelf and in the credit register. Quick-commerce apps cannot copy the way you know your customers.", watch: "Stock that has not moved in 60 days", link: { label: "Shop profit calculator", href: "/tools/shop-profit-calculator" } },
      { k: "FMCG Distribution", v: "The company wants payment early and the shops pay late. You stand in between with your own money.", watch: "Credit days given and received" },
      { k: "Pharmacy", v: "Medicine expires quietly. Return it on time, and keep the nearest doctors informed about what you stock.", watch: "Stock that expires in 90 days" },
      { k: "Franchise", v: "The fee is only the beginning. Royalty and compulsory purchase continue for years. Speak to three owners before you sign.", watch: "Total paid to the brand each month" },
      { k: "Selling Online", v: "Returns, packing and advertising eat the margin after the order looks profitable.", watch: "Profit on one order after returns", link: { label: "Meesho profit calculator", href: "/tools/meesho-profit-calculator" } },
    ],
  },
  {
    id: "agriculture", name: "Agriculture", line: "The season decides, so plan the cash", img: "/images/women/masala.webp", pos: "50% 45%", alt: "Turmeric, chilli and whole spices on a dark table",
    money: "Weather and market prices are not in your hands. The steady businesses add something of their own: they process, they sell directly, or they serve other farmers.",
    trades: [
      { k: "Agri Business", v: "Input shops, nurseries and processing units spend months before the money returns. Farmers also pay after the harvest, so arrange working capital for the whole season.", watch: "Cash needed until the next harvest" },
      { k: "Dairy", v: "Feed cost and the milk rate decide everything while you sell raw milk. Paneer, curd and ghee let your quality set the price.", watch: "Feed cost for each litre", link: { label: "Goat and dairy calculator", href: "/tools/goat-dairy-profit-calculator" } },
    ],
  },
  {
    id: "making", name: "Making Things", line: "Machines cost money even when they stand still", img: "/images/msme/workshop.webp", pos: "50% 45%", alt: "An old lathe in a working machine shop",
    money: "Machines, power, premises and skilled people have to be paid every month. Growth comes from steady orders, fewer rejects, and business customers who pay on time.",
    trades: [
      { k: "Manufacturing Units", v: "You buy steel today, deliver in three weeks, and get paid in 60 to 90 days. That gap needs its own plan.", watch: "Rejection rate and days to payment", link: { label: "Guide for MSME owners", href: "/business-coach-for-msme" } },
      { k: "Garments and Textiles", v: "Last season’s design is this season’s loss. Make small lots, and repeat only what sells.", watch: "Pieces unsold after one season" },
      { k: "Printing and Packaging", v: "Job work is easy to underprice. Count the setting time and the wasted sheets, and go after customers who order every month.", watch: "Share of repeat orders" },
    ],
  },
  {
    id: "services", name: "Services", line: "You sell hours, and the day has only so many", img: "/images/sagar-office-team.webp", pos: "50% 18%", alt: "Sagar Babar in his office, with his team at work behind him",
    money: "Little stock and little machinery. The limit is the work you and your team can handle. The usual traps are low prices, work that keeps growing after the quote, and one client who brings half the income.",
    trades: [
      { k: "IT Services", v: "Move from single projects to yearly contracts. Sagar knows this trade from inside: Comsense Technologies, which he co-founded in 2014, serves 100+ clients.", watch: "Billable hours" },
      { k: "Digital Agencies", v: "“One small change” is where the profit goes. Write down the rounds of changes before you begin.", watch: "Income share of the largest client" },
      { k: "Education and Coaching", v: "Fees come late and good teachers leave. Fix the batch size, the fee date and the teacher’s path.", watch: "Students who join the next batch" },
      { k: "Clinics", v: "Doctors are rarely taught the business side. Shorter waiting and a reminder call fill more appointments than advertising.", watch: "Missed appointments" },
      { k: "Beauty and Wellness", v: "Customers follow the stylist to the next salon. Build a client list that belongs to the salon.", watch: "Repeat visit rate" },
      { k: "Fitness", v: "January fills the gym and April empties it. The first three months decide who renews.", watch: "Members who renew" },
      { k: "Garages", v: "Spare parts lock up cash, and trust brings the next car. Show the old part before you charge for the new one.", watch: "Parts not used in 90 days" },
      { k: "Finance and Insurance", v: "People buy from somebody they trust, and tell two friends. Keep the papers clean and the promises small.", watch: "New clients from referrals" },
      { k: "Transport", v: "An empty return trip costs as much as a full one. Fuel and late payments take the rest.", watch: "Fuel cost for each trip" },
    ],
  },
  {
    id: "property", name: "Property", line: "Large sums, long waits", img: "/images/msme/sparks.webp", pos: "40% 45%", alt: "A worker cutting steel, with sparks flying",
    money: "Approvals take time and the amounts are large. Cash planning and trust weigh more here than in almost any other trade.",
    trades: [
      { k: "Real Estate", v: "One deal may take a year to close. Keep a second, steady income such as rentals or property services while you wait.", watch: "Months of expenses in the bank" },
      { k: "Construction", v: "Steel and cement prices move after you have quoted. Put a price clause in the tender, and bill by stage.", watch: "Work done but not yet billed" },
    ],
  },
];

export const seFaqs: Faq[] = [
  { q: "My business fits two sectors. Which one should I read?", a: "Read the one that brings most of your money. A bakery that also runs a café counter should begin with restaurants, and then look at retail for its packed products." },
  { q: "My industry is not listed. What should I do?", a: "These 24 trades are common among small businesses in Maharashtra. If yours is missing, the stage guides still apply. You can also write to contact@sagarbabar.com and tell us which trade to add.", link: { label: "Find your stage", href: "/start-here" } },
  { q: "Which industries are easiest to start in?", a: "Service businesses usually need the least money, because they sell skill and time. Easy to start is a different thing from easy to grow: they reach a ceiling when the owner’s hours run out." },
  { q: "Does this page cover rules and licences for each trade?", a: "Only the main ones, in a few words. For anything legal or related to tax, confirm with your CA or with the office that issues the licence.", link: { label: "Common registrations", href: "/topics/startup#registrations" } },
  { q: "Are the examples real businesses?", a: "No. The kirana store, the fabrication unit and the agency are made-up examples that show how one problem differs by trade. The founders in the podcast section are real, and they tell their own stories." },
  { q: "I have not chosen a business yet. Is this page for me?", a: "It will be more useful after you decide. Begin with the ideas page, choose two or three, and then read the entry for that trade here.", link: { label: "See business ideas", href: "/business-ideas" } },
];
