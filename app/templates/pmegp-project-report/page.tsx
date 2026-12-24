import Link from "@/components/shared/SiteLink";
import PmegpReportApp from "@/components/templates/apps/PmegpReportApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "pmegp-project-report";
const description = "Fill in a PMEGP project report format online and download it in Excel, Word or PDF. Loan, EMI, five-year profit, DSCR and break-even are worked out. Free.";
export const metadata = templateMetadata(slug, "PMEGP Project Report Format in Excel, Word and PDF", description);

const faqs = [
  { q: "Can I write the PMEGP project report myself?", a: "Yes. The rules we read ask for a project report. They do not say that a CA or a consultant must write it. If you use help, read every line before you submit it, because the bank will ask you and not the consultant." },
  { q: "Does this report guarantee a PMEGP loan or subsidy?", a: "No. It puts your numbers in order. The agency gives marks to the application, the bank decides on the loan, and the subsidy depends on the approval of the scheme and the funds of the year." },
  { q: "Is this the official PMEGP format?", a: "No. We could not find one fixed official layout. This report follows the parts that banks usually read: cost, finance, market, five years of profit, repayment, DSCR and break-even. If your branch or agency gives you its own form, use that and copy the figures from here." },
  { q: "How much working capital can I show?", a: "Not more than 40% of the project cost for a manufacturing unit and 60% for a service or trading unit. A project with only working capital is not eligible. The form shows an error if you cross the limit." },
  { q: "Should I add land to the project cost?", a: "No. Leave out the price of land. You can include the shed, repairs, machines, furniture, licence fees and working capital. Ask the branch before you add a long lease." },
  { q: "What DSCR does the bank want?", a: "It must be clearly above 1, because at 1 every rupee goes to the bank. Many guides mention figures between 1.25 and 1.5, but banks set their own limit. Ask your branch which figure it uses." },
  { q: "Why is the subsidy not shown as income?", a: "Because you do not receive it. The bank keeps it in a deposit for three years, and it reduces your loan later if the unit is running. A report that depends on it from the first month is not safe." },
  { q: "Do I need class 8 for PMEGP?", a: "Yes, if the project is above ₹10 lakh in manufacturing or above ₹5 lakh in service. For smaller projects the guidelines do not ask for it." },
  { q: "Can I change the report after downloading it?", a: "Yes. The Word file is open for editing. In Excel the yellow cells are yours, and the other figures change with them. If you change a number in one file, change it in the other too." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="PMEGP Project Report Format in Excel, Word and PDF"
      description={description}
      intro="Fill in your machines, sales and costs. The report works out your own share, the loan, the EMI and five years of profit, in the order in which a banker reads them."
      app={<PmegpReportApp />}
      faqs={faqs}
      faqIntro="What applicants ask before they take a PMEGP report to the bank."
      checked="23 December 2026"
      sources={[
        { label: "PMEGP portal, Ministry of MSME", href: "https://pmegp.msme.gov.in" },
        { label: "Delhi KVIB: revised PMEGP guidelines, with the working capital limits", href: "https://dkvib.delhi.gov.in/dkvib/revised-scheme-guidelines-prime-minister-employeement-generation-programmepmegp" },
        { label: "ComplyKart: guideline figures and the portal on 8 December 2026", href: "https://www.complykart.com/blog/pmegp-loan-subsidy-eligibility-apply-online" },
        { label: "Fastlegal: parts of a bank project report, with DSCR and break-even", href: "https://cred.fastlegal.in/pmegp-project-report" },
      ]}
      cta={{ lead: "The report is only the beginning.", title: "Learn to run the numbers.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Plan with Business Canvas", href: "/courses/business-canvas" } }}
    >
      <h2>Before you spend an evening on this</h2>
      <p>Check that the scheme can take your form. On 23 December 2026 we found no published approval for PMEGP after 31 March 2026. A private website reported on 8 December that the form for new units was working, but it also said that the form does not guarantee a subsidy in this financial year.</p>
      <p>So open the portal yourself and call the District Industries Centre. The details are in our article on <Link href="/blogs/pmegp-loan-2026-27-open-or-closed">whether PMEGP is open or closed</Link>. The evening is not wasted even if you have to wait. A bank asks for the same figures for any business loan, and you will need them yourself.</p>

      <h2>Collect these papers first</h2>
      <p>You can fill in the form in about an hour if the facts are already on the table. Without them you will guess, and guesses are easy to see.</p>
      <ul>
        <li>A written quotation for every machine, with the supplier’s name and the date</li>
        <li>The rent agreement or ownership paper of the place</li>
        <li>The price of each raw material from at least two suppliers</li>
        <li>Notes, messages or orders from people who will buy from you</li>
        <li>The interest rate and loan period that your branch gives for this scheme</li>
      </ul>

      <h2>How to fill in the difficult parts</h2>
      <h3>Full capacity</h3>
      <p>Take what the machine can make in a normal working day and multiply it by the working days in a month. Use the speed that you saw in a running unit. The figure in the brochure is usually the best hour of a new machine.</p>
      <h3>The first year</h3>
      <p>No unit sells everything from the first month. The machine arrives late, the helper is new and the shops try a small order first. Between 50% and 60% of capacity is a careful beginning for many small units. If your plan works only at 90%, the plan is weak, and it is better to know this now.</p>
      <h3>The reason behind the sales figure</h3>
      <p>This is the box that decides how seriously the rest is read. “There is a lot of demand” is not a reason. “I visited 71 shops, and 29 told me in writing what they buy each month” is one. If you have not visited anybody yet, stop here and do that first.</p>
      <h3>Money for your family</h3>
      <p>Most formats leave this out. We ask for it because it is the usual cause of trouble. When the unit cannot feed the house, the owner takes money from working capital, and then there is no cash for material.</p>

      <h2>A worked example: paper bags near Sangamner</h2>
      <p>The sample in the form is a made-up unit. Rekha wants to make brown paper bags in a village. She has worked on such a machine for four years.</p>
      <Table
        caption="The main figures in the sample report"
        head={["What", "Amount"]}
        rows={[
          ["Machines, shed repair and wiring", "₹8,40,000"],
          ["Working capital, about 24% of the cost", "₹2,60,000"],
          ["Project cost", "₹11,00,000"],
          ["Her own share, 5%", "₹55,000"],
          ["Loan from the bank", "₹10,45,000"],
          ["EMI at 11% for seven years", "₹17,893 a month"],
          ["Subsidy if approved, 35%, kept for three years", "₹3,85,000"],
        ]}
      />
      <p>At 60% of capacity she sells bags for ₹27,36,000 in the first year. After paper, pay, rent and power, ₹2,92,800 is left. The EMIs take ₹2,14,715. The DSCR is 1.36.</p>
      <p>Then comes the honest part. Only about ₹6,500 a month is left for the house, and she needs ₹10,000. The report says this openly, and it also says that her husband’s salary covers the first year. A banker trusts this more than a report in which everybody becomes rich by March.</p>
      <p>There is one more weak point. The notes from the shops add up to 1,450 kg a month, but the plan needs 2,400 kg. She has written that too, with a date by which she must find the other shops.</p>

      <h2>What a bank officer looks for</h2>
      <ol>
        <li><strong>Do the figures agree?</strong> The machine price in the report must match the quotation. Own share and loan must add up to the project cost. This form does the additions for you, but only you can match the quotations.</li>
        <li><strong>Has this person done the work before?</strong> Four years on somebody else’s machine says more than a certificate.</li>
        <li><strong>Can the EMI be paid in a poor month?</strong> Look at section 9 of the report before the officer does.</li>
        <li><strong>Who will buy?</strong> Names and quantities. The officer may call one of them.</li>
        <li><strong>Is the old record clean?</strong> Missed payments on a phone loan or a card can stop a good project. Check your credit score before you apply.</li>
      </ol>
      <p>PMEGP also gives marks to the application. A project up to ₹10 lakh needs at least 50 out of 100, and a larger one needs 60. Rekha’s project is above ₹10 lakh, so she needs 60 marks and a pass in class 8.</p>

      <h2>Three figures you must be able to explain</h2>
      <p><strong>DSCR.</strong> Take the cash that the unit earns in the year before the loan, and divide it by the EMIs of that year. For Rekha it is ₹2,92,800 divided by ₹2,14,715. The bank sees how much room she has if something goes wrong.</p>
      <p><strong>Break-even.</strong> Out of every ₹100 of sales, paper and glue take about ₹65. The other ₹35 has to pay the staff, rent, power, interest and wear of the machine. Together these are about ₹9 lakh a year, so she needs sales of about ₹25.6 lakh. That is 56% of capacity. Her plan for the first year is 60%, so the margin is thin.</p>
      <p><strong>Depreciation.</strong> The machine loses value every year, although no cash leaves the drawer. We take 15% of the first cost for machines and fittings and 10% for the shed. It lowers the profit on paper, but not the cash for the EMI.</p>

      <h2>If sales are only half</h2>
      <p>The report answers this question by itself. In the sample, half the sales would leave Rekha short by about ₹33,700 a month. This does not mean that she should give up. It means that she should collect more orders before the machine arrives, or begin with a smaller machine.</p>
      <p>Change one thing at a time in the form and look at section 11 again. Try a cheaper machine, a longer loan period or one helper instead of two. You will soon see which change matters the most in your business.</p>

      <h2>Mistakes that send a report back</h2>
      <ul>
        <li><strong>A report bought from a shop.</strong> The same dairy or masala report reaches the same bank ten times, with only the name changed.</li>
        <li><strong>Working capital that is too high.</strong> Above 40% in manufacturing, the file does not fit the rules.</li>
        <li><strong>Subsidy shown as own money.</strong> Your own share must come from you.</li>
        <li><strong>No pay for helpers.</strong> If your brother will work there, write what he will be paid, even if it is small.</li>
        <li><strong>Prices with GST in one place and without it in another.</strong> Choose one way and ask your CA when you are not sure.</li>
      </ul>
      <p>To test the loan alone, use the <Link href="/tools/pmegp-subsidy-calculator">PMEGP subsidy calculator</Link>. It uses the same rules as this report. If the unit will be in Maharashtra, compare it with the <Link href="/templates/cmegp-project-report">CMEGP project report</Link> too.</p>
      <p><strong>Please note:</strong> all the sample prices are made up. Use the prices in your own quotations, and ask a CA to read the report before you submit it.</p>
    </TemplatePage>
  );
}
