import Link from "@/components/shared/SiteLink";
import CmegpReportApp from "@/components/templates/apps/CmegpReportApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "cmegp-project-report";
const description = "CMEGP project report format for Maharashtra with the 2025 limits. Enter costs and sales, see EMI, profit and DSCR, and download PDF, Word or Excel. Free.";
export const metadata = templateMetadata(slug, "CMEGP Project Report Format: PDF, Word and Excel", description);

const faqs = [
  { q: "What should a CMEGP project report contain?", a: "The state MSME website asks for the business activity, the investment, the machinery, the expected income and expenses, and the jobs it will create. This format covers all of these and adds the loan repayment, DSCR and break-even, which a bank usually wants to see." },
  { q: "Is there an official CMEGP format?", a: "The CMEGP portal offers a sample project report and an undertaking form on its application page. Download both and compare them with your report before you upload it. If your District Industries Centre asks for its own layout, follow that." },
  { q: "What is the highest project cost under CMEGP?", a: "₹1 crore for a manufacturing unit and ₹50 lakh for a service or agri-allied unit, under the government resolution of 21 May 2025. The subsidy is counted only on ₹50 lakh and ₹20 lakh of that cost." },
  { q: "How much of my own money do I need?", a: "10% of the project cost in the general category and 5% in the special categories. Special includes SC, ST, OBC, VJNT, women, minorities, ex-servicemen and differently abled applicants." },
  { q: "Can I use this report for my existing shop?", a: "No. CMEGP is only for a new unit. For a business that is already running, look at the Mudra loan report instead." },
  { q: "How large can the project report file be?", a: "The portal takes PDF files. When we checked, guides to the form gave a limit of 1 MB for the project report. Press Print, choose “Save as PDF” and check the size before you upload." },
  { q: "Do I have to attach quotations?", a: "The bank will want them for the machines. RBL Bank, for example, asks for original quotations. Keep the originals, and see where the portal lets you add other documents." },
  { q: "Will the DIC reject the report if the profit is small?", a: "We found no rule about a smallest profit. What matters is that the unit can pay the EMI and that you can explain each figure. The DIC or the Khadi Board checks the file, and the bank decides on the loan." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="CMEGP Project Report Format: PDF, Word and Excel"
      description={description}
      intro="Planning a new unit in Maharashtra? Replace the sample with your own costs and sales. The report applies the CMEGP limits, works out the EMI and shows if the unit can repay it."
      app={<CmegpReportApp />}
      faqs={faqs}
      faqIntro="Questions about the report, the portal and the District Industries Centre."
      checked="23 December 2026"
      sources={[
        { label: "CMEGP government resolution of 21 May 2025", href: "https://maha-cmegp.gov.in/resources/application-doc/GR2025.pdf" },
        { label: "CMEGP portal: questions and answers", href: "https://maha-cmegp.gov.in/faq" },
        { label: "CMEGP portal: online application, with the sample report and undertaking", href: "https://maha-cmegp.gov.in/onlineapplication" },
        { label: "Maharashtra MSME department: contents of the report and list of documents", href: "https://msme.maharashtra.gov.in/scheme/chief-minister-employment-generation-programme-cmegp/" },
        { label: "RBL Bank: what a lending bank asks for under CMEGP", href: "https://www.rbl.bank.in/business-banking/government-sponsored-scheme/maharashtra-chief-minister-employment-generation-programme" },
      ]}
      cta={{ lead: "One page before twenty.", title: "Test the idea first.", primary: { label: "See Business Canvas for ₹499", href: "/courses/business-canvas" }, secondary: { label: "Start Business 1.0", href: "/courses/business-1.0" } }}
    >
      <h2>Five questions the report must answer</h2>
      <p>The state MSME department says that the project report should explain five things. If you keep them in mind, the form becomes much easier.</p>
      <Table
        caption="What the department asks, and where it goes in this format"
        head={["The question", "Section of the report"]}
        rows={[
          ["What will the business do?", "2 and 3: the unit and the market"],
          ["How much will you invest?", "5: project cost and who pays"],
          ["Which machines do you need?", "4: machines, with the supplier’s quotation"],
          ["What will you earn and spend?", "6 and 7: monthly costs and five years of profit"],
          ["How many jobs will it create?", "6: people, their number and pay"],
        ]}
      />
      <p>The report adds two answers that the bank needs: how the loan will be repaid, and what happens if sales are only half of the plan.</p>

      <h2>The limits, checked in the government order</h2>
      <p>Many websites still show the old limits, and some have the two subsidy limits the wrong way round. The form uses the resolution of 21 May 2025.</p>
      <Table
        caption="CMEGP limits for a new unit"
        head={["", "Makes a product", "Service or agri-allied"]}
        rows={[
          ["Highest project cost", "₹1 crore", "₹50 lakh"],
          ["Cost that earns a subsidy", "Up to ₹50 lakh", "Up to ₹20 lakh"],
          ["Working capital in the cost", "At most 40%", "At most 60%"],
          ["Class 8 needed above", "₹10 lakh", "₹5 lakh"],
        ]}
      />
      <p>If you cross one of the first or last two limits, a red message appears in the form. To see only the loan and the subsidy, use the <Link href="/tools/cmegp-subsidy-calculator">CMEGP subsidy calculator</Link>. Both use the same rules, so the figures will match.</p>

      <h2>A garage in Nashik, from the first count to the EMI</h2>
      <p>This is a made-up example, and it is the sample in the form. Kiran is a trained mechanic. After eight years in a service centre he wants his own two-wheeler garage.</p>
      <p><strong>He counts before he plans.</strong> On two Sundays he walks through the parking of nine housing societies and counts 1,120 two-wheelers. He also sits near two small garages and sees that each services about 11 vehicles a day.</p>
      <p><strong>He sets a low first year.</strong> His garage could take 260 vehicles a month. He plans for 156, which is six a day. The average bill is ₹650.</p>
      <p><strong>He lists the cost.</strong> A lift, a compressor, a washing pump and two tool sets come to ₹2,90,000. Shop fitting is ₹1,10,000, furniture and wiring ₹40,000, and working capital ₹1,60,000. The project cost is ₹6,00,000.</p>
      <p><strong>He sees who pays.</strong> He is in the general category and the shop is in the city. His own share is ₹60,000 and the loan is ₹5,40,000. If the scheme approves him, ₹90,000 of subsidy waits in a deposit for three years.</p>
      <p><strong>He checks the EMI.</strong> At 11% for five years it is ₹11,741 a month. In the first year the garage earns ₹1,89,600 before the loan, and the EMIs take ₹1,40,891. The DSCR is 1.35.</p>
      <p><strong>He finds the problem himself.</strong> Only about ₹4,060 a month is left for the house. His wife’s salary will have to run the family for a year. They talk about it at home before he goes to the bank, and he writes it in section 10.</p>
      <p>From the second year the table looks better, because more vehicles come and the rent stays the same. If only half the vehicles come in the first year, he is short by about ₹26,800 a month. So he plans to sell yearly service plans in April and May, before the slow rainy months.</p>

      <h2>How to fill it in, one sitting at a time</h2>
      <h3>First sitting: outside your house</h3>
      <p>Do not open the form yet. Get the quotations, ask about the rent and count your customers. Stand near a similar business on a normal weekday, and write down how many people go in and how many come out with a bag.</p>
      <h3>Second sitting: the costs</h3>
      <p>Enter the machines, the raw material and the people. Write the monthly pay that a person in your area will really accept. Then add rent, electricity and the small costs that everybody forgets, such as phone, transport and repairs.</p>
      <h3>Third sitting: the sales</h3>
      <p>Enter full capacity and the average price. Then choose a careful share for the first year. Look at the break-even capacity in section 9. If it is higher than your first-year share, the unit makes a loss in that year. Change the plan, and do not change the figure only to make it look nice.</p>
      <h3>Fourth sitting: read it aloud</h3>
      <p>Read the full report to somebody at home. Wherever they ask “How do you know that?”, add one more line. The officer will ask the same thing.</p>

      <h2>Uploading it on the portal</h2>
      <ol>
        <li>Open maha-cmegp.gov.in and choose the application for an individual or for a self help group.</li>
        <li>Download the sample report and the undertaking there, and check that nothing in them is missing from yours.</li>
        <li>Save your report as a PDF and check that every page can be read on a phone.</li>
        <li>Make sure that the project cost in the online form is the same as in the report.</li>
        <li>Keep the Word and Excel files. If the bank asks for a change, you will need them the same day.</li>
      </ol>
      <p>After that, the District Industries Centre or the Khadi Board looks at the file, and the bank makes its own decision. The training under the scheme must be finished before the loan money is released.</p>

      <h2>Where these reports go wrong</h2>
      <ul>
        <li><strong>A running business shown as new.</strong> CMEGP is only for new units. An old bill book in your name will raise a question.</li>
        <li><strong>The same sales in all five years.</strong> The bank knows that the first year is the slowest.</li>
        <li><strong>No line for the owner’s house.</strong> Everybody at the table knows that you have to eat.</li>
        <li><strong>The highest possible loan.</strong> People ask for ₹50 lakh because the limit is ₹50 lakh. The EMI does not care about the limit.</li>
        <li><strong>A machine without a reason.</strong> If a cheaper one can do the work of the first year, buy that and write why.</li>
      </ul>
      <p>If you are not sure about the idea itself, put it on one page first with the <Link href="/templates/business-model-canvas">Business Model Canvas</Link>. And if you will make your product in a village, look at the <Link href="/templates/gram-panchayat-noc-format">gram panchayat NOC application</Link> as well.</p>
      <p><strong>Please note:</strong> the garage and its prices are samples. This report is not an approval, and it does not replace the advice of the DIC, your bank or your CA.</p>
    </TemplatePage>
  );
}
