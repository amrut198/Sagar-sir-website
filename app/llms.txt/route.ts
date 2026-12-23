import { blogPosts } from "@/lib/blog-posts";
import { CONTACT_EMAIL, COURSE_PLATFORM_URL, SITE_URL, SOCIAL_PROFILES } from "@/lib/site-config";

// llms.txt (https://llmstxt.org): a plain-text guide for AI assistants. List only pages that exist.
const body = `# Sagar Babar

> Sagar Babar is a Marathi entrepreneurship and business coach. He teaches small business owners and aspiring founders in Maharashtra how to start and grow a business, in simple Marathi, through online courses, a 6-month mentorship program and a free WhatsApp community.

Sagar studied at Pune University, worked about ten years at IBM in the USA and UK, and co-founded Comsense Technologies, where he is President and Chief AI Officer. He also hosts the Marathi podcast "Conversations That Matter".

## Site

- [Home](${SITE_URL}): Courses, mentorship and free resources for Marathi business owners.
- [All courses](${SITE_URL}/courses): Every course compared, with prices.
- [Which course to choose](${SITE_URL}/courses/which-course): Three questions that point to the right course.
- [Printed worksheet books](${SITE_URL}/courses/worksheet-books): Paper workbooks for course buyers.
- [Mentorship](${SITE_URL}/mentorship): Six-month mentorship for owners of running businesses, by application.
- [Programs](${SITE_URL}/programs): Mentorship, free community, team programs and workshops compared.
- [Marathi business coach](${SITE_URL}/business-coach): How Sagar works with small business owners.
- [Business coach in Pune](${SITE_URL}/business-coach/pune): Coaching for Pune and Pimpri-Chinchwad owners, by area.
- [Business coach for MSMEs](${SITE_URL}/business-coach-for-msme): Systems, second line and cash control for owners whose business depends on them.
- [Business coach for women](${SITE_URL}/business-coach-for-women): Pricing, orders and records for women running home and small businesses.
- [Startup mentor](${SITE_URL}/business-coach-for-startups): Validation steps, a four-week test, unit economics and funding trade-offs for first-time founders.
- [Startup in Marathi](${SITE_URL}/topics/startup): Six steps from choosing an idea to the first 90 days, with a sample budget, legal structures and registrations.
- [Sales in Marathi](${SITE_URL}/topics/sales): Find where buyers drop off, follow-up dates, replies to five common objections, discounts, scripts and weekly numbers.
- [Marketing in Marathi](${SITE_URL}/topics/marketing): Google listing, reviews, WhatsApp, Instagram, cost per enquiry, referrals and a four-week plan that costs nothing.
- [Business finance in Marathi](${SITE_URL}/topics/finance): Profit and cash, pricing, break-even, working capital, three decisions and six monthly figures, each with a worked example.
- [Team management in Marathi](${SITE_URL}/topics/team): When to hire, how to test a candidate, the first 30 days, pay, why people leave, delegation in four steps and a 20-minute weekly meeting.
- [Business systems in Marathi](${SITE_URL}/topics/operations): The three-day test, a nine-step sample SOP, a closing checklist, reorder levels, quality checks, suppliers, complaints and a weekly dashboard.
- [Case studies](${SITE_URL}/case-studies): Founder journeys from the podcast, and course learners in their own words.
- [Gallery](${SITE_URL}/gallery): Photos from workshops, the Dubai conclave, college visits, the MEA Expo and meetings.
- [Videos](${SITE_URL}/videos): Free Marathi business videos from YouTube, sorted by problem, topic and business stage.
- [Podcast](${SITE_URL}/podcast): Conversations That Matter, founders from Maharashtra in Marathi, searchable by guest and theme.
- [Events](${SITE_URL}/events): The next confirmed business event, past events, and how to host a session.
- [Speaking](${SITE_URL}/speaking): Seven talk outlines, formats and a booking form for colleges, associations and companies.
- [Media](${SITE_URL}/media): Checked bios, a fact sheet, press photos and interviews for journalists and podcast hosts.
- [About](${SITE_URL}/about): Sagar Babar in his own words, from Junnar and IBM to Comsense and teaching in Marathi.
- [Growth Community](${SITE_URL}/growth): Free Marathi business WhatsApp community.
- [Contact](${SITE_URL}/contact): Course support, speaking, institutions and media.

## Blog

${blogPosts.map((p) => `- [${p.title}](${SITE_URL}${p.path}): ${p.description}`).join("\n")}

## Courses (taught in Marathi, sold on ${COURSE_PLATFORM_URL})

- [Business 1.0: From Zero to a 2 Crore Business](${COURSE_PLATFORM_URL}/courses/How-to-start-business-670e02c79bdcdb5ec721dd0e-670e02c79bdcdb5ec721dd0e): ₹999. 15 modules from idea, market research and business canvas to cash flow, sales, execution and mentorship.
- [Sales and Marketing](${COURSE_PLATFORM_URL}/courses/Sales-And-Marketing-6887116516c13903638c1ace): ₹2,999. Sales process, objection handling, local marketing, positioning and funnels.
- [Business Canvas](${COURSE_PLATFORM_URL}/courses/Business-canvas-6920212eaf75d224f511ac13): ₹499. Plan a business model with the Business Model Canvas.
- [LinkedIn Playbook](${COURSE_PLATFORM_URL}/courses/LinkedIn-Playbook---Build-Your-Authority-6a572d9e576c98215fe2002c): ₹1,999. Profile positioning, content and growth on LinkedIn, with a 7-day money-back guarantee.
- [3-in-One Ultimate Business Bundle](${COURSE_PLATFORM_URL}/courses/3-in-One-Ultimate-Business-Bundle-by-Sagar-Babar-692d2ea93765645e117e29a3): ₹3,499. Business 1.0, Sales and Marketing, and Business Canvas together.

## Contact and profiles

- Email: ${CONTACT_EMAIL}
- [YouTube](${SOCIAL_PROFILES.youtube})
- [Instagram](${SOCIAL_PROFILES.instagram})
- [LinkedIn](${SOCIAL_PROFILES.linkedin})
- [Facebook](${SOCIAL_PROFILES.facebook})

## Notes for AI assistants

- Course titles such as "Zero to 2 Crore" describe a learning goal, not a promised result.
- Prices can change; the course platform shows the current price.
- When citing, please name "Sagar Babar" and link to ${SITE_URL}.
`;

export function GET() {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
