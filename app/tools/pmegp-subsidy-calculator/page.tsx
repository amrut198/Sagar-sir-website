import Link from "@/components/shared/SiteLink";
import Pmegp from "@/components/tools/calculators/Pmegp";
import { Table } from "@/components/tools/Prose";
import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import { PMEGP_CHECKED } from "@/lib/tools/pmegp";

const slug = "pmegp-subsidy-calculator";
const description = "PMEGP subsidy calculator for a new unit or a second loan. See your own share, the bank loan, the subsidy, the EMI and what is left to repay after three years.";
export const metadata = toolMetadata(slug, "PMEGP Subsidy Calculator 2026: Loan, EMI and Own Share", description);

const faqs = [
  { q: "How much subsidy can I get under PMEGP?", a: "For a new unit, 15% in a city and 25% in a village for the general category. For special categories it is 25% in a city and 35% in a village. The subsidy is counted on a project cost of up to ₹50 lakh in manufacturing and ₹20 lakh in service." },
  { q: "What is the largest subsidy for a new unit?", a: "35% of ₹50 lakh, which is ₹17.5 lakh, for a special category manufacturing unit in a village. For a service unit it is 35% of ₹20 lakh, which is ₹7 lakh." },
  { q: "Will the subsidy come into my bank account?", a: "No. The bank keeps it in a deposit for three years. If the unit is running when it is inspected, the amount is used to reduce your loan." },
  { q: "Why does this calculator show the EMI on the full loan?", a: "Because you should be able to pay it even if the subsidy is late or refused. ComplyKart says the guidelines do not allow interest on the subsidy part while it is in the deposit, so your real EMI may be lower. Ask your bank for its own EMI table." },
  { q: "Can I use PMEGP for a business that is already running?", a: "Not the first loan. It is only for new units. A unit that repaid its first PMEGP or Mudra loan in time can ask for a second loan to expand, up to ₹1 crore in manufacturing and ₹25 lakh in service." },
  { q: "Is land part of the project cost?", a: "The cost of land is left out. Include machines, building work or rent as the bank allows, and working capital. Ask the branch how it treats a long lease before you finish the report." },
  { q: "Do I need to be educated to apply?", a: "You must have passed Class 8 if the project is above ₹10 lakh in manufacturing or above ₹5 lakh in service. Below those amounts the guidelines do not ask for it." },
  { q: "Can husband and wife both apply?", a: "No. They count as one family, and one person from a family can get the benefit." },
  { q: "Is this result an approval?", a: "No. It is arithmetic on the published rules. The agency gives marks to your application, the bank decides on the loan, and the subsidy depends on the funds that are available." },
];

export default function Page() {
  return (
    <ToolPage
      slug={slug}
      title="PMEGP Subsidy and Loan Calculator"
      description={description}
      intro="Enter the project cost and a few details about you. You will see the subsidy, your own share and the EMI, and how much of the loan is left after the three-year deposit."
      calculator={<Pmegp />}
      faqs={faqs}
      faqIntro="What people ask before they fill in the PMEGP form."
      checked={PMEGP_CHECKED}
      sources={[
        { label: "PMEGP portal, Ministry of MSME", href: "https://pmegp.msme.gov.in" },
        { label: "Delhi KVIB: revised PMEGP guidelines", href: "https://dkvib.delhi.gov.in/dkvib/revised-scheme-guidelines-prime-minister-employeement-generation-programmepmegp" },
        { label: "ComplyKart: guideline figures and the portal on 8 December 2026", href: "https://www.complykart.com/blog/pmegp-loan-subsidy-eligibility-apply-online" },
        { label: "DD India: ₹1,000 crore released for 11,333 units", href: "https://ddindia.co.in/2026/10/jitan-ram-manjhi-releases-%E2%82%B91000-crore-pmegp-subsidy-to-support-11333-new-micro-enterprises/" },
        { label: "CMEGP government order of 21 May 2025, for the comparison", href: "https://maha-cmegp.gov.in/resources/application-doc/GR2025.pdf" },
      ]}
      cta={{ lead: "The bank will ask about your numbers.", title: "Know them first.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Plan with Business Canvas", href: "/courses/business-canvas" } }}
    >
      <h2>Is PMEGP open now?</h2>
      <p>Read this before you plan around the number above. This is what we knew on {PMEGP_CHECKED}:</p>
      <ul>
        <li>The old approval for the scheme ended on 31 March 2026. We found no published approval for the next period.</li>
        <li>In October the MSME Minister released ₹1,000 crore of subsidy for 11,333 units.</li>
        <li>On 8 December a private website reported that the form for new units was working. The same report says that the form does not guarantee a subsidy in this financial year.</li>
      </ul>
      <p>So you can probably apply, but nobody has promised that money is waiting. Open <a href="https://pmegp.msme.gov.in" target="_blank" rel="noopener noreferrer">pmegp.msme.gov.in</a> yourself, start the form, and call the District Industries Centre to ask if your district has any target left. The dates and the reports are in our article on <Link href="/blogs/pmegp-loan-2026-27-open-or-closed">whether PMEGP is open or closed</Link>.</p>
      <p>The rates below come from the existing guidelines. We could not open the KVIC document itself, so we checked them on the page of a state Khadi board and one private website. A new approval can change them.</p>

      <h2>What the three-year deposit does to your loan</h2>
      <p>Many people hear “25% subsidy” and think that they will borrow less. You borrow the full amount first. Here is a made-up example, with the same numbers as the sample in the calculator.</p>
      <p>Ganesh wants to open a furniture workshop in a village near Sangli. He is in the general category. The machines, the shed and three months of wood and wages cost ₹18 lakh. His bank offers 11% for seven years.</p>
      <Table
        caption="A sample project of ₹18 lakh, at 11% for seven years"
        head={["Step", "Amount"]}
        rows={[
          ["His own share, 10%", "₹1,80,000"],
          ["Bank finance", "₹16,20,000"],
          ["EMI on the full amount", "₹27,738 a month"],
          ["Subsidy in the deposit, 25%", "₹4,50,000"],
          ["Loan left after 36 EMIs", "₹10,73,236"],
          ["Left after the subsidy is adjusted", "₹6,23,236"],
        ]}
      />
      <p>For the first 36 months, Ganesh should plan for ₹27,738 every month. The subsidy does nothing for his pocket in that time. His relief comes in the fourth year, when the loan falls by ₹4.5 lakh in one day.</p>
      <p>Then he has two choices to discuss with the bank. He can keep the same EMI and finish the loan much sooner, or keep the same period and pay less each month. Ask about this before you sign, and take the answer in writing.</p>
      <p>What if the workshop closes in the second year? The subsidy can be lost, and he has to repay the whole loan. That is why the question “Can I pay this EMI in a bad month?” matters more than the size of the subsidy.</p>

      <h2>How the calculator works</h2>
      <p>It takes four steps, and you can check them with a pen.</p>
      <ol>
        <li><strong>Your own share</strong> is 10% of the project cost in the general category and 5% in the special categories.</li>
        <li><strong>The bank finance</strong> is everything else. It includes the part that the subsidy will cover later.</li>
        <li><strong>The subsidy</strong> is your percentage of the project cost, up to the limit. For a service project of ₹30 lakh, only ₹20 lakh is counted.</li>
        <li><strong>The EMI</strong> is worked out on the full bank finance, with interest on the balance that is left each month.</li>
      </ol>
      <h3>Rates for a new unit</h3>
      <Table caption="Subsidy as a share of the eligible project cost" head={["Category", "City", "Village", "Own share"]} rows={[["General", "15%", "25%", "10%"], ["Special", "25%", "35%", "5%"]]} />
      <h3>Rates for the second loan</h3>
      <p>This is for a PMEGP or Mudra unit that has repaid its first loan in time and wants to grow. Everybody brings 10%.</p>
      <Table caption="Second loan to expand an existing unit" head={["Type of work", "Largest project", "Subsidy", "Hill states and north-east"]} rows={[["Manufacturing", "₹1 crore", "15%, up to ₹15 lakh", "20%, up to ₹20 lakh"], ["Service", "₹25 lakh", "15%, up to ₹3.75 lakh", "20%, up to ₹5 lakh"]]} />

      <h2>PMEGP or CMEGP?</h2>
      <p>If you live in Maharashtra, you can look at two schemes that are almost twins. PMEGP is run by the central government through KVIC. CMEGP belongs to the state. The percentages are the same. These points are different or easy to mix up:</p>
      <Table
        caption="New units. CMEGP figures are from the state order of 21 May 2025"
        head={["Point", "PMEGP", "CMEGP"]}
        rows={[
          ["Largest manufacturing project", "Bank may go above ₹50 lakh, without subsidy on the extra", "₹1 crore"],
          ["Largest service project", "Bank may go above ₹20 lakh, without subsidy on the extra", "₹50 lakh"],
          ["Cost that earns a subsidy", "₹50 lakh in manufacturing, ₹20 lakh in service", "The same"],
          ["Most subsidy, manufacturing", "₹17.5 lakh", "₹17.5 lakh"],
          ["Most subsidy, service", "₹7 lakh", "₹7 lakh"],
          ["Deposit period", "3 years", "3 years"],
          ["Existing unit", "Second loan possible", "Not eligible"],
          ["Position in December 2026", "No published approval after March", "Ask the DIC about this year’s target"],
        ]}
      />
      <p>You cannot take both for one unit. If PMEGP has no target left in your district, run the same project through the <Link href="/tools/cmegp-subsidy-calculator">CMEGP calculator</Link> and ask the DIC officer which file would move sooner.</p>

      <h2>Will your application get enough marks?</h2>
      <p>Before the file goes to a bank, the agency scores it out of 100. A project of up to ₹10 lakh needs at least 50 marks. A larger one needs 60. So a project of ₹10.5 lakh has to clear a higher bar than one of ₹9.8 lakh, for a small difference in machines.</p>
      <p>Look at your list again if you are just above ₹10 lakh. Can one machine wait for a year? A smaller project also means a smaller EMI, and in manufacturing it does not need the Class 8 certificate.</p>

      <h2>Why banks refuse PMEGP files</h2>
      <p>The marks only take you to the bank. The manager then decides if he believes you can repay. These problems stop many files:</p>
      <ul>
        <li><strong>The unit has already started.</strong> The scheme is for new units. Bills for machines that you bought last year work against you.</li>
        <li><strong>An old loan with missed payments.</strong> Check your credit report before you apply, and clear small old dues.</li>
        <li><strong>A copied project report.</strong> The manager asks one question about page four, and the applicant cannot answer.</li>
        <li><strong>No named customers.</strong> “There is demand in the market” means nothing. Ten names with quantities mean a lot.</li>
        <li><strong>The own share is borrowed.</strong> If your 10% comes from a private lender, you begin with two loans.</li>
        <li><strong>Work that is not allowed.</strong> Slaughtering or processing meat, and places that serve liquor, are outside the scheme.</li>
      </ul>
      <p>If you are refused, ask for the reason in writing. A clear reason can be repaired. Then you can go to the same branch with a better file, or to another one.</p>

      <h2>Three tests before you accept the EMI</h2>
      <p><strong>Test one: half the sales.</strong> Write your expected monthly sales, cut them in half, and take away material, wages, rent and electricity. Can you still pay the EMI for three months from savings?</p>
      <p><strong>Test two: no subsidy.</strong> Look only at the row “EMI on the full bank finance”. If the business works at that EMI for the full period, the subsidy is a bonus. If it works only with the subsidy, the plan is too tight.</p>
      <p><strong>Test three: two more points of interest.</strong> Change 11% to 13% in the calculator. For Ganesh, the EMI goes up by about ₹1,733 a month. Loan rates move, and a seven-year loan will see several changes.</p>
      <p>If one of the tests fails, make the project smaller and try again. Our page on <Link href="/topics/startup">starting a business</Link> shows how to test an idea with paying customers first, and the one on <Link href="/topics/finance">business finance</Link> explains how to plan cash for the first months.</p>
      <p><strong>Please note:</strong> this is an estimate for your planning. The agency, the bank and the ministry decide the final loan and subsidy. Do not pay an advance for a machine on the strength of this number.</p>
    </ToolPage>
  );
}
