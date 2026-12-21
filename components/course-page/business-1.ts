/* Copy from content/pages/courses-business-1-0.md. Items marked TO VALIDATE or SAGAR TO ADD there are left out. */
import type { CoursePage } from "./types";

export const ACCESS_URL = "https://course.sagarbabar.com/s/authenticate?url=/t/activecourses";

export const business1: CoursePage = {
  courseId: "business-1",
  enrolUrl: "https://course.sagarbabar.com/courses/How-to-start-business-670e02c79bdcdb5ec721dd0e-670e02c79bdcdb5ec721dd0e",
  hero: {
    kickerMr: "व्यवसाय सुरू करायचा आहे, पण सुरुवात कुठून करू? हा व्यवसाय कसा सुरू करावा कोर्स त्यासाठीच आहे.",
    kickerEn: "Want to start a business but don't know where to begin? This course is for exactly that.",
    title: "How to Start a Business: Business 1.0,",
    accent: "from zero to ₹2 crore",
    sub: "How to start a business, step by step: this course in simple Marathi takes you from \"I have an idea\" to a business that pays its own bills. 15 modules. Worksheets you fill in about your own business. A cash-flow sheet you can keep using long after the last video.",
    priceNote: "One-time payment · Lifetime access",
    enrolLabel: "START BUSINESS 1.0 FOR ₹999",
  },
  teacher: {
    kicker: "Who is teaching you",
    title: "Learn Business From a Founder Who Built One",
    paragraphs: [
      "I am Sagar Babar. I grew up in Junnar, studied BCS and MCS at Pune University, and spent about ten years with IBM in the USA and the UK. IBM sponsored my Executive MBA from Steinbeis in Germany.",
      "I co-founded Comsense Technologies with other ex-IBMers. Today it works with 100+ clients across India, Singapore, Germany, South Africa and the USA.",
      "I am its President and Chief AI Officer. I also head the AI and IT sector at MEDC (Maharashtra Economic Development Council), I am a charter member of TiE Pune, and I am co-convenor of the Global Entrepreneurs Forum.",
      "None of that is useful to you unless I can explain business in the language you think in. So Business 1.0 is taught in simple Marathi. When I use a word like \"niche\" or \"cash flow\", I stop and explain it with an example from a shop, a service or a small unit.",
    ],
    chips: ["10 years at IBM, USA and UK", "Co-founder, Comsense Technologies", "President & Chief AI Officer, Comsense", "Head, AI & IT sector, MEDC", "Charter member, TiE Pune", "Co-convenor, Global Entrepreneurs Forum"],
  },
  problem: {
    kicker: "The problem",
    title: "Most Small Businesses Don't Fail for Lack of Hard Work",
    intro:
      "A tiffin service that is full every day but never has money at the end of the month. A kirana shop that gives credit to half the street and then can't pay its own supplier on time. In each case the owner worked hard. What was missing was a short list of basics.",
    items: [
      { title: "The idea was picked without checking the market.", text: "\"My cousin did well with this\" is not market research." },
      { title: "The owner didn't know the numbers.", text: "Sales looked fine, so everything felt fine. Then a supplier asked for payment and the account was empty." },
      { title: "Everything ran through one person.", text: "The owner was salesman, accountant, delivery boy and complaint desk, so the business could not grow beyond one person's day." },
      { title: "Sales came only from people who already knew the owner.", text: "Relatives and neighbours bought once. After that, sales went flat." },
    ],
    close: "Business 1.0 takes these one at a time, in the order you are likely to meet them.",
  },
  studyPlan: {
    kicker: "A three-week way to study it",
    title: "Watch in an Afternoon, Apply in Three Weeks",
    intro: "You can watch the whole course in an afternoon, but the worksheets are where the value is. A pace that works for many working owners:",
    weeks: [
      { label: "Week 1", title: "Modules 1 to 5 · Idea to Vision", text: "Watch two short lessons each evening. Spend the weekend on market research: speak to at least ten possible customers in person or on the phone." },
      { label: "Week 2", title: "Modules 6 to 10 · Canvas to Technology", text: "Fill in the canvas on Monday. Build your start-up budget mid-week. On the weekend, enter real numbers in the cash-flow template." },
      { label: "Week 3", title: "Modules 11 to 15 · Marketing to Mentorship", text: "Plan one month of marketing. Practise your price conversation on real enquiries. End the week by setting your Monday review routine." },
    ],
    tip: "Already run a business? Start with Module 9 (Cash Flow), then go back to the beginning. Many problems an existing owner feels in sales or staff show up first in the cash numbers.",
  },
  afterPay: [
    { title: "Checkout", text: "Checkout happens on Sagar Babar's course platform at course.sagarbabar.com." },
    { title: "Log in", text: "Log in with the details used at checkout.", access: true },
    { title: "Find the course", text: "Business 1.0 appears under your active courses. Start with the introduction, then Module 1." },
    { title: "Download the files", text: "Download the worksheets, canvas template and cash-flow file from inside the course." },
    { title: "Get help", text: "Questions about the course go to the email and WhatsApp support listed inside it." },
  ],
  quotes: {
    kicker: "What learners say",
    title: "From People Who Took the Course",
    items: [
      {
        quote: "Sagar course is simple, practical, and easy to understand in Marathi. The real-life examples made everything clear, and applying this knowledge has directly benefited my business. Highly recommended!",
        name: "Datta Dhige",
        business: "Organic Vegetables, Chikhli (Buldhana)",
        avatar: "/images/avatar-datta.webp",
      },
      {
        quote: "Even with a Punjabi background, I found Sagar course detailed and easy to understand. It provided me clear mentorship and direction for growing my business. Heartfelt thanks!",
        name: "Vanita Kanade",
        business: "Home Food Business",
        avatar: "/images/avatar-vanita.webp",
      },
    ],
    note: "1,698 people have enrolled in Business 1.0 so far. On the course platform it is rated 5.0 (3 ratings).",
  },
  notFor: [
    { title: "Owners already above ₹2 crore with a working team.", text: "Most of this will feel basic. Mentorship is the better fit." },
    { title: "People looking for a quick income trick.", text: "There are no shortcuts here, only the basics in the right order." },
    { title: "Anyone who will not do the worksheets.", text: "Watching without applying gives you notes, not a better business." },
  ],
  faqs: [
    { q: "I haven't studied business. Will I understand this?", a: "Yes. That is who it is for. Every term is explained in Marathi with an everyday example. If you can manage a WhatsApp group, you can follow this course." },
    { q: "My business is in a village or small town. Is this only for Pune and Mumbai?", a: "No. Datta Dhige, quoted above, grows organic vegetables in Chikhli, Buldhana. Cash flow, customers and pricing work the same way in a taluka as in a city." },
    { q: "I already run a business. Is this too basic for me?", a: "Below ₹2 crore, usually not. The Cash Flow, Sales, Team Building and Execution modules deal with problems many running businesses carry for years." },
    { q: "₹999 for a recorded course. Will I actually finish it?", a: "It is about three hours in short lessons. The three-week plan above is one way to pace it. The worksheets keep you moving, because each one is about your own business, not a textbook case." },
    {
      q: "Can this course guarantee I will reach ₹2 crore?",
      a: "No course can promise that, and I won't. \"Zero to ₹2 crore\" is the stage this course is built for. Whether you get there depends on your market, your effort and your decisions.",
      link: { label: "Read the disclaimer", href: "/disclaimer" },
    },
    { q: "Is this how to start a business course really in Marathi?", a: "Yes. Taught in Marathi, with worksheets in both Marathi and English." },
    { q: "How do I get help if I'm stuck?", a: "Email and WhatsApp support is included for course questions. Mentorship is the next step for personal guidance." },
    { q: "How long do I have access?", a: "Lifetime. Come back to the Investment module when you are ready to borrow, or the Team module when you are about to hire." },
    { q: "What about refunds?", a: "Refund rules are on the refund policy page.", link: { label: "Read the refund policy", href: "/refund-policy" } },
  ],
  cta: {
    title: "Start With the Basics. Build Something That Lasts.",
    quote: { text: "Entrepreneurship is not about speed or scale alone, it is about building businesses that last.", by: "Sagar Babar" },
    line: "15 modules. Worksheets, a canvas template and a cash-flow sheet. Simple Marathi. Lifetime access.",
    extras: [
      { label: "Get the 3-in-1 Bundle", text: "Business 1.0, Sales & Marketing and Business Canvas for ₹3,499.", href: "/courses#all-courses" },
      { label: "Compare all courses", text: "See all five courses side by side.", href: "/courses#all-courses" },
      { label: "Access your courses", text: "Open your courses on the course platform.", href: ACCESS_URL, external: true },
    ],
  },
};

/* The 15 modules: what each covers, the worksheet exercise, and the mistake it prevents. */
export const modules = [
  { title: "Idea", covers: "Finding a business idea that suits your skills, your money and your location.", does: "List five ideas and score each one on the money it needs, the skill it needs and how many people around you would pay for it.", prevents: "Falling in love with one idea before you have compared it with anything else." },
  { title: "Passion", covers: "Why \"follow your passion\" is only half the advice.", does: "Write down what you will still enjoy about this business on a slow, tiring day in its third year.", prevents: "Choosing something that looks exciting for a month and becomes a burden for years." },
  { title: "Market Research", covers: "Talking to real customers before spending a rupee.", does: "Prepare a short list of questions and speak to at least 20 possible buyers. You note what they pay today and what annoys them.", prevents: "Mistaking polite interest (\"chhan aahe, kara na\") for real demand." },
  { title: "Niche", covers: "Choosing one specific group of customers you can serve better than the shop next door.", does: "Describe your main customer in one paragraph: age, place, what they buy, how they decide.", prevents: "The \"everyone is my customer\" problem, which usually means no one is." },
  { title: "Vision", covers: "Writing down where the business should be in three and five years, in numbers.", does: "Set a turnover figure, a team size and the owner's role for each year.", prevents: "A vision that is only a slogan on the board outside the shop." },
  { title: "Business Canvas", covers: "Your whole business on one page: who you serve, what you offer, how money comes in and where it goes.", does: "Fill in the canvas template that comes with the course.", prevents: "Discovering six months in that a key cost or channel was never planned." },
  { title: "Team Building", covers: "When to hire the first person and what to hand over first.", does: "List every task you did last week and mark which ones someone else could learn in a month.", prevents: "The owner becoming the bottleneck in his own business." },
  { title: "Investment", covers: "How much money you really need, and where it can come from: savings, family, bank loans or government schemes.", does: "Build a simple start-up budget with a buffer for slow months.", prevents: "Borrowing more than the business can repay." },
  { title: "Cash Flow", covers: "Money in, money out, credit you give and credit you take.", does: "Enter your own numbers in the Excel cash-flow template and update it weekly.", prevents: "The surprise of an empty account in a month when sales looked good." },
  { title: "Technology", covers: "Simple tools for billing, payments, customer records and WhatsApp communication.", does: "Choose one tool for each job and drop the rest.", prevents: "Paying for software nobody in the business actually opens." },
  { title: "Marketing", covers: "Getting known in your area and online without a big budget.", does: "Plan one month of local and online activity with a fixed small budget.", prevents: "Random posting and pamphlets with no way to see what worked." },
  { title: "Sales", covers: "Turning enquiries into paying customers, talking about price, and following up.", does: "Write your answer to \"too expensive\" and use it on your next three enquiries.", prevents: "Giving a discount every time a customer hesitates." },
  { title: "Execution", covers: "Weekly routines that keep a plan moving.", does: "Set a Monday review with five numbers you check every week.", prevents: "Plans that are written once and never looked at again." },
  { title: "Customer Service", covers: "Why a repeat sale costs less than a first sale, and how to handle complaints.", does: "Write a simple process for what happens when a customer complains.", prevents: "Losing a good customer over one bad experience." },
  { title: "Mentorship", covers: "Finding and using mentors, peers and communities.", does: "Name three people you could ask for advice and what you would ask each.", prevents: "Making every big decision alone." },
];

export const included = [
  { title: "About 31 video lessons", text: "Around 3 hours in total, in short parts you can watch on a phone." },
  { title: "Taught in simple Marathi", text: "With examples from shops, services, food businesses and small units." },
  { title: "Worksheets in English and Marathi", text: "For each stage, so you apply every lesson to your own business." },
  { title: "Business canvas template", text: "To map your business on one page." },
  { title: "Excel cash-flow template", text: "To keep using after the course." },
  { title: "Checklists", text: "For starting and running the business." },
  { title: "Certificate", text: "Of completion." },
  { title: "Email and WhatsApp support", text: "For course questions." },
  { title: "Lifetime access", text: "Come back when you reach the next stage." },
];
