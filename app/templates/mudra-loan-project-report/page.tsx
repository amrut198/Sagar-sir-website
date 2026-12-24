import Link from "@/components/shared/SiteLink";
import MudraReportApp from "@/components/templates/apps/MudraReportApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "mudra-loan-project-report";
const description = "Make a Mudra loan project report for a running shop or small unit. Loan use, 12-month cash, EMI check and repayment in Word, Excel or PDF. Free, no sign-up.";
export const metadata = templateMetadata(slug, "Mudra Loan Project Report Format in Excel, Word and PDF", description);

const faqs = [
  { q: "Is a project report necessary for a small Mudra loan?", a: "The Kishor and Tarun checklist asks for one. A Shishu loan of up to ₹50,000 usually needs a simpler form and fewer papers. Even then, one page with the use of the money and your monthly sales helps the officer to say yes." },
  { q: "What are the Mudra loan categories in 2026?", a: "Shishu is up to ₹50,000. Kishor is above that, up to ₹5 lakh. Tarun is above ₹5 lakh, up to ₹10 lakh. Tarun Plus is above ₹10 lakh, up to ₹20 lakh, and only for people who have already repaid a Tarun loan." },
  { q: "Can I use this report for a new business?", a: "It is made for a shop or unit that is already running, because it begins with past sales. For a new unit, use the PMEGP or CMEGP project report on this site, where the forecast is explained in more detail." },
  { q: "Does a Mudra loan come with a subsidy?", a: "Mudra itself is a loan and not a subsidy. If you want a subsidy on a new unit, look at PMEGP or at CMEGP in Maharashtra. Their rules and waiting time are different." },
  { q: "Which interest rate should I write?", a: "Ask the branch and use the rate it gives you. The 11% in the sample is only an example. Each lender sets its own rate, and a difference of 2% changes both the EMI and the total interest." },
  { q: "Should a CA sign this report?", a: "The checklist we read does not say that a CA must sign the report. It does ask for two years of balance sheets and tax returns for loans of ₹2 lakh or more, and most owners need a CA for those. Ask your branch before you pay for anything." },
  { q: "Will the bank accept this format?", a: "It covers the points in the application form, but a branch may want its own format or more papers. Show the officer a draft, and copy your figures into the bank’s form if needed." },
  { q: "Is what I type here sent to you or to a bank?", a: "No. The report is made in your browser. You download it and take it to the branch yourself." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="Mudra Loan Project Report Format in Excel, Word and PDF"
      description={description}
      intro="Your shop is running, and you need stock or a machine. Put in your sales, your quotations and your costs. You get a short report that shows what the money will buy and how the shop will pay it back."
      app={<MudraReportApp />}
      faqs={faqs}
      faqIntro="Answers for owners who are going to the branch with their first loan file."
      checked="23 December 2026"
      sources={[
        { label: "UCO Bank: Mudra application form and checklist for Kishor and Tarun loans (PDF)", href: "https://www.uco.bank.in/documents/d/guest/pmmy-kishore-tarun-application-form" },
        { label: "Press Information Bureau: ten years of the Mudra scheme", href: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2119954" },
        { label: "TaxGuru: government release on the ₹20 lakh limit and Tarun Plus", href: "https://taxguru.in/corporate-law/pmmy-loan-limit-doubles-rs-20-lakh-entrepreneurs.html" },
        { label: "Mudra: official website", href: "https://www.mudra.org.in" },
      ]}
      cta={{ lead: "Before you sign for the loan,", title: "know your cash flow.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Read about finance", href: "/topics/finance" } }}
    >
      <h2>Which Mudra category is yours?</h2>
      <p>You do not choose the category. The amount decides it, and the report writes it for you.</p>
      <Table
        caption="Mudra loan categories, as they stood on 23 December 2026"
        head={["Category", "Loan amount", "Who it suits"]}
        rows={[
          ["Shishu", "Up to ₹50,000", "A cart, a home business or a first small tool"],
          ["Kishor", "Above ₹50,000, up to ₹5 lakh", "A running shop that needs stock, racks or a machine"],
          ["Tarun", "Above ₹5 lakh, up to ₹10 lakh", "A unit with good records that wants to grow"],
          ["Tarun Plus", "Above ₹10 lakh, up to ₹20 lakh", "An owner who has fully repaid a Tarun loan"],
        ]}
      />
      <p>Tarun Plus began on 24 October 2024. If you type a loan above ₹10 lakh, the form asks about your earlier Tarun loan, because a new borrower cannot begin there.</p>

      <h2>How to fill it in</h2>
      <p>Keep three things on the table: your bill book, your bank statement and the quotations. Then go from top to bottom.</p>
      <ol>
        <li><strong>The business.</strong> Write what you sell and to whom. “180 families near the market” tells the officer more than “good location and best service”.</li>
        <li><strong>Why now.</strong> Name the change you expect. Customers ask for something you do not have, or a machine stops work twice a week.</li>
        <li><strong>Sales and profit.</strong> Take the last two years from your tax returns. The branch will compare them, so the figures must be the same.</li>
        <li><strong>Sales up to today.</strong> Add your bills from 1 April to the day of the report. The official checklist asks for this figure.</li>
        <li><strong>What you will buy.</strong> One line for each quotation. The amounts must match the papers you attach.</li>
        <li><strong>The next 12 months.</strong> Write each month’s sales separately. Your shop does not sell the same in July and in October, and the officer knows that.</li>
      </ol>
      <p>Do not skip the line “Money you take home”. Most owners pay house expenses from the drawer. If the report hides it, the cash looks better on paper than it will be in the shop.</p>

      <h2>What the branch looks at</h2>
      <p>We read the Kishor and Tarun application form of a public sector bank to see what it really asks. After your identity and address, most of it comes down to four questions.</p>
      <p><strong>Did this business sell before?</strong> The form asks for two past years, this year’s estimate and next year’s forecast. For a term loan it wants the forecast up to the last year of repayment.</p>
      <p><strong>Where will the money go?</strong> For a machine it asks the name, the supplier, the cost, your share and the loan. For stock it asks about inventory, money that customers owe you and money that you owe suppliers. Parts 3 and 5 of this report give those answers.</p>
      <p><strong>What have you already borrowed?</strong> Old loans have their own table in the form, and you sign that nothing is missing. Add old EMIs here too. The bank can see them in your credit report anyway.</p>
      <p><strong>Can the shop pay?</strong> The form does not do this sum for you. Part 7 of the report does, so that you know the answer before the officer asks.</p>

      <h2>A worked example</h2>
      <p>The shop in the sample is made up. Savita More runs a kirana store in Narayangaon. Customers ask her for ice cream, paneer and frozen peas, and she has no freezer.</p>
      <ul>
        <li>Freezer ₹62,000, racks ₹48,000, billing computer ₹40,000 and first stock ₹1,50,000. The total is ₹3,00,000.</li>
        <li>She puts in ₹50,000 of her own, so the loan is ₹2,50,000. That makes it Kishor.</li>
        <li>At a sample rate of 11% for three years, the EMI is about ₹8,185.</li>
        <li>Her average margin is 17% and the shop costs ₹20,000 a month. In a normal month that leaves about ₹37,517 before any EMI.</li>
        <li>The EMI takes about 22% of that profit.</li>
      </ul>
      <p>Look at July in the cash table. Sales are low, and after the EMI and ₹22,000 for home, the cash hardly moves. It does not fall below zero, because she started with ₹60,000. This is the month to discuss at home before signing.</p>
      <p>Now change “Repay in” from three years to one. The EMI goes above ₹22,000 and takes about 59% of the normal profit. The report then prints a warning. We chose half as the line because a small shop needs room for one bad month. It is our caution, and not a rule of the bank.</p>

      <h2>Before you print</h2>
      <p>Read the report aloud to somebody at home. If they ask a question that you cannot answer, the officer will ask it too. Then check these points:</p>
      <ul>
        <li>The sales on paper match the tax return and the bank statement.</li>
        <li>Each quotation has a date, a name and the same amount as your report.</li>
        <li>You can say how you reached the sales forecast. “Forty families asked for milk products” is an answer. “It will double” is not.</li>
        <li>You know your EMI, your loan and your own share without looking at the page.</li>
      </ul>
      <p>If you need a neat quotation from a local maker who has never made one, send him our <Link href="/templates/quotation-format">quotation format</Link>. If your stock value is only a guess, count it once with the <Link href="/templates/stock-register">stock register</Link>.</p>

      <h2>Papers to keep ready</h2>
      <p>The official checklist says that it is only a guide and that a branch can ask for more. For a Kishor or Tarun loan it lists:</p>
      <ul>
        <li>Proof of identity and proof of residence. A bill used as residence proof should not be older than two months.</li>
        <li>Licences or registration papers that show the name and address of the business</li>
        <li>Bank statement for the last six months, if you have an account</li>
        <li>Balance sheets and tax returns for two years, from ₹2 lakh upwards</li>
        <li>A projected balance sheet, from ₹2 lakh upwards. It covers one year for working capital, or the full period for a term loan.</li>
        <li>Sales of the present financial year up to the date of application</li>
        <li>The project report</li>
        <li>Two photographs, and the partnership deed or company papers if they apply</li>
        <li>Proof of category if you belong to an SC, ST, OBC or minority community</li>
      </ul>
      <p>This template is the project report. It is not a balance sheet. For a loan of ₹2 lakh or more, ask your CA for the balance sheets and give them your figures from here, so that both papers tell the same story.</p>

      <h2>Mistakes that slow down the file</h2>
      <ul>
        <li><strong>Sales that jump.</strong> If you sold ₹37 lakh this year, a forecast of ₹70 lakh needs a very strong reason. A small, steady increase is easier to believe.</li>
        <li><strong>One round figure for everything.</strong> “Shop development, ₹3,00,000” says nothing. Four lines with quotations say a lot.</li>
        <li><strong>Hiding an old loan.</strong> The officer will find it, and then he will doubt the rest of the report.</li>
        <li><strong>Asking for the highest amount.</strong> You must repay all of it with interest. Borrow for what the shop needs this year.</li>
        <li><strong>Using the money elsewhere.</strong> If the loan is for a freezer, buy the freezer and keep the bill. The bank has the right to visit your shop and check.</li>
      </ul>

      <h2>If the EMI looks too heavy</h2>
      <p>Change one thing at a time in the form and watch part 7. A longer period makes the EMI smaller, but you pay more interest in total. Buying the computer from your own savings makes the loan smaller. Raising your margin by even 1% on slow items can help more than either of these.</p>
      <p>Our <Link href="/tools/shop-profit-calculator">shop profit calculator</Link> shows which products really earn your margin. If you are starting a new unit and want a subsidy, compare the <Link href="/tools/pmegp-subsidy-calculator">PMEGP</Link> and <Link href="/tools/cmegp-subsidy-calculator">CMEGP</Link> calculators before you apply. And if customers who buy on credit are the real reason for your cash problem, read about <Link href="/topics/finance">business finance</Link> first. A loan will not fix that.</p>
      <p><strong>Please note:</strong> the bank decides on the loan, the rate and the papers. We are not connected with any bank or with Mudra, and nobody should ask you for a fee to use this format.</p>
    </TemplatePage>
  );
}
