import Link from "@/components/shared/SiteLink";
import BusinessCanvasApp from "@/components/templates/apps/BusinessCanvasApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "business-model-canvas";
const description = "A Business Model Canvas template you can fill in on your phone, in English or Marathi. See a finished example and download one page in Word or PDF. Free.";
export const metadata = templateMetadata(slug, "Business Model Canvas Template in Marathi and English", description);

const faqs = [
  { q: "What is a Business Model Canvas?", a: "It is one page with nine boxes. Together they show who buys from you, why they buy, how you reach them, what you must do and buy, and how money comes in and goes out." },
  { q: "Is it the same as a business plan?", a: "No. The canvas is one page and shows how the business works. A business plan or project report is longer, and it has figures for sales, costs and repayment. Fill in the canvas first, and the longer paper becomes easier." },
  { q: "Will a bank accept the canvas for a loan?", a: "A bank normally wants a project report with figures. The canvas helps you to prepare the answers, but it does not replace the report." },
  { q: "How long does it take?", a: "Give the first version about 30 minutes. Some boxes will be weak, and that is fine. Come back after you have spoken to five customers, and correct it." },
  { q: "Which box should I fill in first?", a: "The customer segment. All the other boxes are answers for that one group of people. If the group changes, the other answers change too." },
  { q: "I have two kinds of customers. Do I need two pages?", a: "Yes, make one page for each. A family that buys one packet and a company that orders 200 gift boxes need different prices, different delivery and a different talk." },
  { q: "Can I print a blank canvas?", a: "Yes. Choose Blank above the paper, and then print it. It comes on one A4 page, sideways, with space to write in every box." },
  { q: "Who made this canvas?", a: "The Business Model Canvas was designed by Strategyzer and is shared under a Creative Commons licence. Our version uses the same nine boxes in a simple table, and the credit line stays at the bottom of the page." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="Business Model Canvas Template in Marathi and English"
      description={description}
      intro="Put your whole business on one page. Change the sample, look at the nine boxes together, and download the page in English or Marathi."
      app={<BusinessCanvasApp />}
      faqs={faqs}
      faqIntro="Short answers for people who are filling in their first canvas."
      checked="23 December 2026"
      sources={[
        { label: "Strategyzer: The Business Model Canvas", href: "https://strategyzer.com/library/the-business-model-canvas" },
        { label: "Strategyzer: the original canvas as a PDF, with its licence", href: "http://strategyzr.s3.amazonaws.com/assets/resources/the-business-model-canvas.pdf" },
        { label: "Wikipedia: Business Model Canvas", href: "https://en.wikipedia.org/wiki/Business_model_canvas" },
      ]}
      cta={{ lead: "One page is ready.", title: "Now test your business.", primary: { label: "See the Business Canvas course", href: "/courses/business-canvas" }, secondary: { label: "Read about starting up", href: "/topics/startup" } }}
    >
      <h2>She wrote nine short answers</h2>
      <p>The sample above is a made-up woman in Kolhapur who sells ladoo and chakli from home. She was busy every week. She also felt that there was never any money left, and she could not say why.</p>
      <p>All the facts were already in her order messages. She just had never seen them side by side. When she put them on one page, two things became clear:</p>
      <ul>
        <li>Her best income came from festival orders and gift boxes.</li>
        <li>The small weekly orders took most of her time and hardly covered the ghee, the gas and the delivery.</li>
      </ul>
      <p>She did not start a new business. She decided to talk about gift boxes from September, and to ask for half the money in advance. The last line of her page says what she will check first: will ten families really book and pay early?</p>
      <p>This is what a canvas is good for. It does not tell you the answer. It shows you where to look.</p>

      <h2>Fill in the boxes in this order</h2>
      <p>Do not go from left to right. Start with the customer on the right side, and leave the costs for the end.</p>

      <h3>1. Customer segment</h3>
      <p>Write one group that you could find on a street or in a WhatsApp group. “Women” is not a group. “Working women in Kothrud who have no time to cook on weekdays” is. If you can name three real people who belong to it, it is clear enough.</p>

      <h3>2. Value proposition</h3>
      <p>Why does this group choose you, and not the shop next door? “Good quality” is what everybody writes. Think of the sentence that a happy customer says to a friend. “She brings it to the door, and it tastes like home” is better than any slogan.</p>

      <h3>3. Channels</h3>
      <p>There are two questions here. How do they first hear about you? And how does the product reach their hands? Write only the channels that you use, or will use this month.</p>

      <h3>4. Customer relationships</h3>
      <p>Some businesses remember every name. Others are quick and quiet, and the customer likes it that way. Write how you talk to people after the first order, and what makes them come back.</p>

      <h3>5. Revenue streams</h3>
      <p>List the different things that people pay for. A tailor may have stitching, alterations and blouse designs. Put a star beside the one that leaves the most money, and not the one that keeps you busiest.</p>

      <h3>6. Key resources</h3>
      <p>What must you have, or the work stops? A machine, a recipe, a licence, a skilled person, a phone number of a supplier. If one of them is only in one person’s head, that is a risk. Note it.</p>

      <h3>7. Key activities</h3>
      <p>Write the three or four jobs that decide if the customer is happy. For a caterer, reaching on time is one of them. Posting on Instagram may not be.</p>

      <h3>8. Key partners</h3>
      <p>Who else must do their work well for you to do yours? Suppliers, a delivery person, a relative who helps in the season. Ask yourself what you would do if this person did not come for a week.</p>

      <h3>9. Cost structure</h3>
      <p>Write where the money goes, with the biggest cost first. Include your own time. Home businesses often leave it out, and then a loss looks like a profit.</p>

      <h2>Read the page like a stranger</h2>
      <p>When all nine boxes are full, keep the page away for a day. Then look for these problems.</p>
      <Table
        caption="What the page may show, and what to do about it"
        head={["What you see", "What it often means", "Try this"]}
        rows={[
          ["The customer box says “everyone”", "You have not chosen yet", "Pick the group that paid you last month"],
          ["The value box could belong to any shop", "Customers will compare only the price", "Ask three buyers why they came back"],
          ["Five income lines and one tired owner", "You are spreading your time too thin", "Stop the one that leaves the least"],
          ["One partner appears in many boxes", "The business depends on one person", "Find a second supplier or helper now"],
          ["A cost has no income that pays for it", "Money goes out from habit", "Cut it for a month and see if anybody notices"],
        ]}
      />
      <p>You do not have to solve everything. Choose the one box that you are least sure about, and write one small test for it in the last line of the form. A test needs a number and a date: “Ten families book by 15 October”, for example.</p>

      <h2>From boxes to numbers</h2>
      <p>The canvas has words. A business also needs figures. When the page makes sense, take the revenue and cost boxes and put amounts beside them. The <Link href="/tools/shop-profit-calculator">shop profit calculator</Link> shows what is left at the end of a month and how much you must sell every day.</p>
      <p>If you need a loan, the next paper is a project report. Look at the <Link href="/templates/pmegp-project-report">PMEGP</Link> or <Link href="/templates/cmegp-project-report">CMEGP</Link> format, or the shorter <Link href="/templates/mudra-loan-project-report">Mudra loan report</Link>. Your customer, value and channel boxes will help you to write the part about the market.</p>
      <p>And if the business still has no name, the <Link href="/tools/business-name-generator">Marathi business name generator</Link> can give you a list to discuss at home.</p>

      <h2>Mistakes we see often</h2>
      <ul>
        <li><strong>Writing dreams as facts.</strong> “500 customers” is a wish if you have 12. Write 12, and test how to get to 20.</li>
        <li><strong>Long sentences.</strong> Each box takes up to 170 characters. If you need more, you are explaining and not deciding.</li>
        <li><strong>Filling it in alone.</strong> Show it to somebody who works with you. They usually know which box is not true.</li>
        <li><strong>Making it once.</strong> Put the date on the page and make a new one after three months. The changes between two pages teach you more than one perfect page.</li>
        <li><strong>Hiding it in a file.</strong> Print it and keep it on the wall where you take orders.</li>
      </ul>

      <h2>Use it with your family or team</h2>
      <p>Print one blank page for each person. Give everybody ten minutes to fill it in without talking. Then put the pages beside each other and compare the first box.</p>
      <p>In many small businesses, the husband, the wife and the helper will each write a different customer. Nobody is wrong. They have just never said it aloud. Agree on one group for the next three months, and many small daily arguments become easier to settle.</p>
      <p>If you want help with each box, the <Link href="/courses/business-canvas">Business Canvas course</Link> explains them in Marathi, step by step.</p>
    </TemplatePage>
  );
}
