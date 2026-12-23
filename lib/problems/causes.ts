export type Link = { label: string; href: string };
export type Cause = { title: string; why: string; steps: [string, string]; number: string; links: Link[] };

const L = {
  sales: { label: "Sales guide", href: "/topics/sales" },
  marketing: { label: "Marketing guide", href: "/topics/marketing" },
  finance: { label: "Finance guide", href: "/topics/finance" },
  team: { label: "Team guide", href: "/topics/team" },
  operations: { label: "Operations guide", href: "/topics/operations" },
  mindset: { label: "Mindset guide", href: "/topics/mindset" },
  startup: { label: "Startup guide", href: "/topics/startup" },
  daily: { label: "Daily sales report", href: "/templates/daily-sales-report" },
  quote: { label: "Quotation format", href: "/templates/quotation-format" },
  stock: { label: "Stock register", href: "/templates/stock-register" },
  offer: { label: "Offer letter", href: "/templates/offer-letter-format" },
  canvas: { label: "Business Model Canvas", href: "/templates/business-model-canvas" },
  profit: { label: "Shop profit calculator", href: "/tools/shop-profit-calculator" },
  msme: { label: "MSME interest calculator", href: "/tools/msme-interest-calculator" },
  late: { label: "How to recover a late payment", href: "/blogs/msme-late-payment-new-law-2026-recover-money" },
  ai: { label: "Write the message with AI", href: "/topics/ai-for-business" },
  idea: { label: "The idea stage", href: "/stages/idea-stage" },
  mentorship: { label: "Mentorship", href: "/mentorship" },
} satisfies Record<string, Link>;

/* Built from the diagnosis table and the five explanations in content/pages/problems.md. */
export const causes = {
  uncounted: { title: "You cannot see where the sale is lost", why: "Sales depend on how many people hear about you, how many of them ask, and how many of those buy. Without a count, every fix is a guess.", steps: ["Write down every person who asks for a price, with the date and what they wanted.", "In the evening, count how many asked and how many bought."], number: "enquiries in a week", links: [L.daily, L.sales] },
  fewEnquiries: { title: "Fewer people are finding you", why: "Your selling may be fine. The number of people at the door has fallen, perhaps because their route, their phone habits or a new shop has changed.", steps: ["Ask five regular customers how they found you, and ask three old ones where they buy now.", "Choose one place where your customers already are, such as Google or a housing society group, and work only on that."], number: "new enquiries in a week", links: [L.marketing, L.ai] },
  noFollowUp: { title: "Nobody calls back", why: "People ask, get busy and forget. The shop that calls again on the promised day often gets the order, even at a slightly higher price.", steps: ["Give every open enquiry a next call date.", "Call the people on today’s date before 12, and ask if anything in the price was not clear."], number: "follow-up calls made in a day", links: [L.daily, L.quote, L.sales] },
  weakOffer: { title: "Your offer is not clear enough", why: "The customer has understood the price, but not what he gets, by when, and what happens if something goes wrong.", steps: ["Write your main offer in three lines: what, by when, and what is not included.", "Show it to five people who do not know your work, and correct every line they ask about."], number: "quotations accepted out of ten", links: [L.quote, L.canvas, L.sales] },
  priceNoValue: { title: "The customer sees the price, but not the difference", why: "“Too expensive” usually means “I do not see why you cost more”. A discount hides the question. It does not answer it.", steps: ["Write three true differences: quality, time, service or guarantee. Say them before you say the price.", "For two weeks, give no discount without taking something out of the work."], number: "sales made without a discount", links: [L.sales, L.quote] },
  wrongCustomer: { title: "You are talking to the wrong customer", why: "Some people buy only on price. If most of your visitors are like that, better words will not help. A different customer will.", steps: ["Look at your last ten happy customers and write what they have in common.", "Change one board, listing or message so that it speaks to that kind of person."], number: "enquiries from the right kind of customer", links: [L.canvas, L.marketing] },
  bargaining: { title: "Bargaining has become a habit", why: "They say it is expensive, and they still buy. They are testing if you will come down. Each time you do, you teach them to ask again.", steps: ["Decide the lowest price for your ten main items, and tell everybody at the counter.", "When somebody asks for less, offer a smaller pack or a later date."], number: "discount given in a day, in rupees", links: [L.sales, L.profit] },
  marginUnknown: { title: "You do not know what each product leaves you", why: "One product may earn for three others. Until you know which one, more work can bring you less money.", steps: ["Take your ten best sellers and write the buying price, the selling price and what is left.", "Stop, reduce or reprice the weakest one."], number: "average margin, in percent", links: [L.profit, L.finance] },
  oldPrices: { title: "Your costs went up and your prices did not", why: "Material, rent and wages rise a little at a time. If the price stays the same for a year, the difference comes out of your own pocket.", steps: ["Work out today’s cost of your three main items.", "Raise the price of one of them this week, and count the customers before and after."], number: "margin on your main item", links: [L.profit, L.finance] },
  fixedCosts: { title: "Your monthly costs are too heavy", why: "Rent, EMI and salaries must be paid even in a slow month. If they are high, you need a very large sale before the first rupee is yours.", steps: ["List every monthly cost, and mark the ones that did not bring a customer.", "Reduce or renegotiate one of them, and work out your daily break-even sale."], number: "sale needed in a day to cover costs", links: [L.profit, L.finance] },
  udhari: { title: "Your profit is in other people’s pockets", why: "You have already earned this money and paid for the material. It is waiting in your customers’ accounts, while your own bills come on time.", steps: ["List who owes you, how much and since when. Call the largest one first, before lunch.", "Set one rule for new credit: an amount, and a number of days."], number: "money owed to you, in rupees", links: [L.msme, L.late, L.finance] },
  deadStock: { title: "Your money is sitting on the shelf", why: "Stock that does not move is cash that you cannot use. It also gets old, dusty or damaged while you wait.", steps: ["Mark everything that has not sold in three months.", "Sell those items as sets or at cost, and do not order them again this season."], number: "value of stock older than three months", links: [L.stock, L.operations] },
  mixedMoney: { title: "House money and business money are mixed", why: "When both live in one account, nobody can say if the shop earned well or if the house spent more.", steps: ["Open or choose one account that is only for the business.", "Fix a monthly amount for yourself, and take it on one date."], number: "money taken for the house in a month", links: [L.finance, L.profit] },
  heavyEmi: { title: "Your payments fall before your money comes", why: "The business may be healthy, but the EMI, rent and suppliers are due on dates when the account is low.", steps: ["Write the next eight weeks on one page: money in, money out, and the balance.", "Ask one supplier or the bank to move a date, before the difficult week arrives."], number: "lowest bank balance in the next eight weeks", links: [L.finance, { label: "Finance worksheets", href: "/courses/worksheet-books" }] },
  noContact: { title: "You have no way to reach them again", why: "They were happy, and then life went on. If you do not have their number and their permission, you have to wait for luck.", steps: ["Ask every buyer if you may send useful updates on WhatsApp, and save the name with what they bought.", "Send one useful message in two weeks, and no forwards."], number: "customers who bought a second time", links: [L.marketing, L.ai] },
  uneven: { title: "Your service changes from day to day", why: "People come back when the second visit is like the first. If it depends on who is at the counter, they do not take the chance.", steps: ["Write the five steps of your main service and keep them where the work is done.", "Ask three customers every day: “What should we have done better?”"], number: "complaints in a week", links: [L.operations, L.team] },
  noReminder: { title: "Nobody reminds them", why: "A service is due, a pack is finished or a festival is near. The customer means to come, and then somebody else’s message arrives first.", steps: ["Write when each kind of customer usually needs you again.", "Send a short personal reminder a few days before that date."], number: "repeat orders in a week", links: [L.marketing, L.ai] },
  unclearRole: { title: "The job was never written down", why: "They expected one kind of work and got another. Both of you feel cheated, and the person leaves without saying why.", steps: ["Write the role, the hours, the weekly off and the pay for each person on one page.", "Sit with each of them for ten minutes and correct it together."], number: "people with a written role", links: [L.offer, L.team] },
  noTraining: { title: "They were left alone too early", why: "A new person who makes mistakes in front of customers, without help, begins to look for another job in the first month.", steps: ["Choose one task and show it, do it together, and then watch.", "Give two weeks to training before you judge anybody."], number: "tasks that a new person can do alone", links: [L.team, L.operations] },
  noGrowth: { title: "They cannot see what comes next", why: "The pay is fine and the work is clear, but next year looks the same as this one. Good people notice that first.", steps: ["Talk to each person for fifteen minutes: what do they want to learn this year?", "Give one of them a small area to run, with one number to look after."], number: "monthly talks done", links: [L.team, L.mentorship] },
  nothingWritten: { title: "Everything is in your head", why: "Your staff may be willing, but only you know how it is done. So they call you, and you believe that they cannot manage.", steps: ["Pick the task you are called about most, and write its steps while you do it.", "Give the page to one person and do not step in for three days."], number: "calls you get in a day about work", links: [L.operations, L.team] },
  noAuthority: { title: "They know how, but they may not decide", why: "The steps are clear, but every price, refund and exception still waits for you. That is a rule you made, and you can change it.", steps: ["Fix an amount up to which staff may decide without calling you.", "Look at their decisions once a week, and not in the middle of the day."], number: "decisions made without you in a week", links: [L.team, L.operations] },
  ownerIsProduct: { title: "Customers buy you, and not the business", why: "They ask for you by name. It feels good, but the business can be only as big as your own day.", steps: ["Bring one trained person into every meeting with your five largest customers.", "Let that person make the next call, while you stay in the background."], number: "customers served without you", links: [{ label: "₹1 to ₹2 crore stage", href: "/stages/1-to-2-crore" }, L.mentorship, L.team] },
  untested: { title: "The idea has not met a stranger", why: "Fear is large when there are no facts. Friends say it is a good idea, but only a stranger’s money can tell you.", steps: ["Talk to twenty people who may buy, and ask what they do about this today.", "Ask three of them for a small advance or a first order."], number: "strangers who said yes with money", links: [L.idea, { label: "Business ideas", href: "/business-ideas" }, L.startup] },
  noLossLimit: { title: "You do not know how much you can lose", why: "Without a limit, every risk feels like losing everything. With a number in front of you, it becomes a decision.", steps: ["Write the amount and the number of months your house can bear without this income.", "Plan a first version that costs less than that."], number: "loss limit, in rupees", links: [L.mindset, L.startup] },
  noDate: { title: "Everything is ready except the date", why: "You have asked people, and you know your limit. More preparation will not make it feel safer. A date and a first customer will.", steps: ["Fix the day of your first sale, within the next 30 days, and tell two people.", "List what is really needed for that one sale, and leave the rest for later."], number: "days left until the first sale", links: [{ label: "Start here", href: "/start-here" }, L.startup, L.quote] },
} satisfies Record<string, Cause>;

export type CauseId = keyof typeof causes;
export const causeOf = (id: CauseId): Cause => causes[id];

type Answer = { label: string; to: Question | CauseId };
export type Question = { ask: string; answers: Answer[] };
export type Complaint = { id: string; /** The part of the business, for labels. */ area: string; say: string; first: Question };

export const complaints: Complaint[] = [
  { id: "sales", area: "Sales", say: "Sales are not increasing.", first: { ask: "Do you know how many people asked you for a price last week?", answers: [
    { label: "No, I do not count", to: "uncounted" },
    { label: "Yes, I have a number", to: { ask: "Is that number lower than three months ago?", answers: [
      { label: "Yes, fewer people ask", to: "fewEnquiries" },
      { label: "It is the same or higher", to: { ask: "Does somebody call back the people who did not buy?", answers: [{ label: "Hardly ever", to: "noFollowUp" }, { label: "Yes, every time", to: "weakOffer" }] } },
    ] } },
  ] } },
  { id: "close", area: "Selling", say: "Many people ask, but few buy.", first: { ask: "Do you call them back within two days?", answers: [
    { label: "Not usually", to: "noFollowUp" },
    { label: "Yes", to: { ask: "What happens when they hear the price?", answers: [{ label: "They go quiet or say it is high", to: "priceNoValue" }, { label: "They ask what is included", to: "weakOffer" }] } },
  ] } },
  { id: "margin", area: "Profit", say: "I work all day and nothing is left.", first: { ask: "Do you know what you earn on each of your main products?", answers: [
    { label: "Not exactly", to: "marginUnknown" },
    { label: "Yes", to: { ask: "Did you raise your prices when your costs went up?", answers: [{ label: "No, I was afraid to", to: "oldPrices" }, { label: "Yes", to: "fixedCosts" }] } },
  ] } },
  { id: "cash", area: "Cash", say: "There is profit on paper, but no money in the bank.", first: { ask: "Do customers owe you more than one month of sales?", answers: [
    { label: "Yes, or I am not sure", to: "udhari" },
    { label: "No", to: { ask: "Is there stock that has not moved for three months?", answers: [
      { label: "Yes, quite a lot", to: "deadStock" },
      { label: "Very little", to: { ask: "Do you take money for the house without writing it down?", answers: [{ label: "Yes, sometimes", to: "mixedMoney" }, { label: "No", to: "heavyEmi" }] } },
    ] } },
  ] } },
  { id: "price", area: "Price", say: "Customers say we are too expensive.", first: { ask: "Do you tell them what is different about your work before the price?", answers: [
    { label: "No, they ask for the price first", to: "priceNoValue" },
    { label: "Yes", to: { ask: "Do these people still buy in the end?", answers: [{ label: "Often, after a discount", to: "bargaining" }, { label: "No, they go away", to: "wrongCustomer" }] } },
  ] } },
  { id: "repeat", area: "Customers", say: "They buy once and never come back.", first: { ask: "Do you have their number, and their permission to write?", answers: [
    { label: "No", to: "noContact" },
    { label: "Yes", to: { ask: "Is the service the same whoever is at the counter?", answers: [{ label: "It depends on the person", to: "uneven" }, { label: "Yes, it is the same", to: "noReminder" }] } },
  ] } },
  { id: "staff", area: "Team", say: "Good people leave after a few months.", first: { ask: "Did they get their work, hours and pay in writing?", answers: [
    { label: "No, we only talked", to: "unclearRole" },
    { label: "Yes", to: { ask: "Did somebody train them for the first two weeks?", answers: [{ label: "They learned on their own", to: "noTraining" }, { label: "Yes", to: "noGrowth" }] } },
  ] } },
  { id: "owner", area: "You", say: "If I take a day off, everything stops.", first: { ask: "Is even one daily task written down, step by step?", answers: [
    { label: "No", to: "nothingWritten" },
    { label: "Yes", to: { ask: "Who has to say yes to a discount or a refund?", answers: [{ label: "Only me", to: "noAuthority" }, { label: "Staff can, up to a limit", to: "ownerIsProduct" }] } },
  ] } },
  { id: "start", area: "Starting", say: "I have been planning to start for two years.", first: { ask: "Has a stranger ever paid you for this, even once?", answers: [
    { label: "Not yet", to: "untested" },
    { label: "Yes", to: { ask: "Do you know how much you can lose without hurting the house?", answers: [{ label: "I have not worked it out", to: "noLossLimit" }, { label: "Yes, I have a number", to: "noDate" }] } },
  ] } },
];
