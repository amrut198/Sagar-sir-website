import Link from "@/components/shared/SiteLink";
import SalarySlipApp from "@/components/templates/apps/SalarySlipApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "salary-slip-format";
const description = "Make a salary slip in Marathi or English and download it in Excel, Word or PDF. PF, ESI and Maharashtra professional tax are worked out for you. Free.";
export const metadata = templateMetadata(slug, "Salary Slip Format in Excel, Word and PDF, with Marathi", description);

const faqs = [
  { q: "Do I have to give a salary slip to my staff?", a: "Yes. The Code on Wages asks employers to issue a wage slip. Under the central rules it is given on or before the day of payment, on paper or digitally. Maharashtra’s own rules can have a different format, so ask your labour consultant which one applies to you." },
  { q: "Can the slip be in Marathi?", a: "Yes. Choose Marathi above the paper and all the headings change. Type the names in Marathi as well. The amount in words also comes in Marathi." },
  { q: "On which amount is PF worked out?", a: "This format uses basic pay and dearness allowance for the days that were paid, up to ₹25,000 a month unless you choose the full pay. If allowances are more than half of the total pay, the new labour codes can count a part of them too. Ask your consultant in that case." },
  { q: "Who has to be covered by ESI?", a: "Guides from late 2026 give the limit as wages up to ₹21,000 a month, or ₹25,000 for a person with a disability, in a covered establishment. The employee pays 0.75% and the employer pays 3.25%. We could not open an official ESIC page to confirm it, so check before you begin." },
  { q: "Why is professional tax ₹300 in February?", a: "The yearly amount in Maharashtra is ₹2,500 for the highest slab. Eleven months at ₹200 make ₹2,200, and February brings the remaining ₹300. The format does this when you choose February." },
  { q: "Does the employer’s share of PF come on the slip?", a: "You may mention it as information, but it is not a deduction from the employee. This slip shows only what is cut from the pay. Remember to count your share when you plan the cost of a new person." },
  { q: "I pay in cash. Do I still need a slip?", a: "Then you need it even more. Write “Cash” as the way of payment and take a signature with the date. A bank transfer is safer for both of you, because the proof makes itself." },
  { q: "Can a salary slip be used for a loan?", a: "Banks often ask for the last three slips along with the bank statement. The amount on the slip and the amount in the account should match, so do not make a slip with a higher figure as a favour." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="Salary Slip Format in Marathi and English"
      description={description}
      intro="Enter the monthly pay and the days worked. The slip works out the pay for this month, the deductions and the amount in hand."
      app={<SalarySlipApp />}
      faqs={faqs}
      faqIntro="For owners who pay between one and ten people and want to do it properly."
      checked="23 December 2026"
      sources={[
        { label: "Labour Ministry: questions and answers on the labour codes, October 2026", href: "https://www.labour.gov.in/static/uploads/2026/11/da640b1558a315e81e22ce5ac12f463f.pdf" },
        { label: "Maharashtra profession tax: Act and schedule", href: "https://cdnbbsr.s3waas.gov.in/s36a4cbdaedcbda0fa8ddc7ea32073c475/uploads/2026/02/202602161497231504.pdf" },
        { label: "Taxmann: wage slip format under the Code on Wages", href: "https://www.taxmann.com/post/blog/wage-slip-format-code-on-wages" },
        { label: "Legal 500: PF wage limit raised to ₹25,000", href: "https://www.legal500.com/intelligence/india/employment-and-hr/epfo-wage-ceiling-increase-what-employers-should-review-before-their-next-payroll" },
        { label: "IncorpX: PF contribution rates in 2026", href: "https://www.incorpx.io/blog/epf-contribution-rates" },
        { label: "CalcGuru: ESI rates and limits", href: "https://calcguru.in/esi/" },
      ]}
      cta={{ lead: "Salaries go out on time.", title: "Now build the team.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Read about teams", href: "/topics/team" } }}
    >
      <h2>Why a small shop needs a salary slip</h2>
      <p>With one helper, everything stays in your head. With four, somebody will say, “You cut one day too many,” and you will not remember. The slip ends that talk in a minute, because the days, the advance and the deductions are on one page.</p>
      <p>It also helps your people. They need slips for a loan, a rented room or a school form. A person who gets a proper slip feels that he has a proper job.</p>

      <h2>What to enter</h2>
      <ol>
        <li><strong>Pay for a full month.</strong> Divide it into basic pay, dearness allowance, house rent allowance and the rest, as you agreed in the <Link href="/templates/offer-letter-format">offer letter</Link>. If you pay one simple amount, enter it as basic pay.</li>
        <li><strong>Days.</strong> First the days in the wage period, then the days to pay for. The second number includes worked days, weekly offs and paid leave.</li>
        <li><strong>Overtime.</strong> Enter the hours and the rate for an hour. Labour law asks for at least twice the normal rate.</li>
        <li><strong>Deductions.</strong> Choose PF, ESI and professional tax only if they apply to you.</li>
        <li><strong>Advance.</strong> Enter only the part that you are taking back this month.</li>
      </ol>
      <p>Decide once whether you divide by the days of the month or by 26, and use the same method for everybody. If you use 26, do not count weekly offs among the days to pay for.</p>

      <h2>One month, worked out</h2>
      <p>Ravi and the shop in this sample are made up. His full pay is ₹19,000: basic ₹12,000, dearness allowance ₹3,000, house rent ₹3,000 and other allowances ₹1,000. In December he is paid for 29 days out of 31, and he worked 6 hours of overtime at ₹190.</p>
      <Table
        caption="Ravi’s slip for December 2026, a sample"
        head={["Line", "How it is worked out", "Amount"]}
        rows={[
          ["Pay for 29 days", "Each part × 29 ÷ 31, rounded", "₹17,773"],
          ["Overtime", "6 hours × ₹190", "₹1,140"],
          ["Total earnings", "", "₹18,913"],
          ["PF", "12% of basic and dearness allowance for 29 days", "₹1,684"],
          ["ESI", "0.75% of total earnings, rounded up", "₹142"],
          ["Professional tax", "Slab for men, above ₹10,000", "₹200"],
          ["Advance taken back", "", "₹1,000"],
          ["Net pay", "₹18,913 less ₹3,026", "₹15,887"],
        ]}
      />
      <p>Look at the two absent days. They cost Ravi ₹1,227 in pay, and his PF became smaller too. If you explain this once with the paper in your hand, he will not think that you cut money because you were angry.</p>

      <h2>PF, ESI and professional tax in short</h2>
      <Table
        caption="What we found on 23 December 2026"
        head={["Deduction", "From the employee", "Up to which pay"]}
        rows={[
          ["Provident fund", "Usually 12% of PF wages. Some notified establishments use 10%.", "₹25,000 a month since 17 September 2026. Earlier it was ₹15,000."],
          ["ESI", "0.75% of wages", "₹21,000 a month"],
          ["Professional tax, men", "₹175 a month from ₹7,501 to ₹10,000, ₹200 above that, ₹300 in February", "No upper limit"],
          ["Professional tax, women", "Nothing up to ₹25,000, then ₹200, and ₹300 in February", "No upper limit"],
        ]}
      />
      <p>The professional tax slabs come from the Maharashtra Act. The PF and ESI figures come from law and payroll websites, because we could not open the official notifications. You can change the PF rate in the form, and all the rates in the Excel file.</p>
      <p>Whether PF and ESI apply to you depends mainly on how many people you employ. Do not start or stop them by guessing. A labour consultant can tell you in one visit.</p>
      <p>Once you cut professional tax, you have to pay it to the state in time. If a month was missed, use our <Link href="/tools/professional-tax-calculator-maharashtra">professional tax late payment calculator</Link>.</p>

      <h2>How much can you cut in one month?</h2>
      <p>The Code on Wages limits all deductions together to half of the wages. The form checks this for you. If an advance is too large, it asks you to spread it over more months.</p>
      <p>This is also a fair way to do it. A man who gets ₹5,000 in hand after a big recovery will ask you for a new advance in ten days, and both of you will be back at the start. Agree on a fixed amount for each month and write it down.</p>

      <h2>The Excel file, for up to ten people</h2>
      <p>If you pay more than one person, take the Excel file. The first sheet has ten rows. Fill the yellow cells once with everybody’s monthly pay. After that, you change only the month, the days, the overtime and the advances.</p>
      <p>The second sheet works out the pay of all ten. The third is the slip. Type an employee number in the yellow cell, and that person’s slip appears. Print it, change the number, and print the next one.</p>
      <p>Save a new copy each month, such as “Salary 2027-01”. Do not write over the old one, because you will need it when somebody asks about the leave of last March.</p>
      <p>The <strong>PDF</strong> is right for sending one slip on WhatsApp. Send it to the person directly and never to the staff group. The <strong>Word</strong> file helps when you want to add your logo or a line about leave balance.</p>

      <h2>Mistakes that lead to arguments</h2>
      <ul>
        <li><strong>Cutting money without a name for it.</strong> “Other ₹500” will bring a question. Tell the person what it is before the payday.</li>
        <li><strong>Forgetting paid leave.</strong> If you promised one paid leave a month, include it in the days to pay for.</li>
        <li><strong>Overtime at the normal rate.</strong> Work out the normal hourly pay first, and then double it.</li>
        <li><strong>Showing less on paper than you pay.</strong> It looks like a saving, but it makes trouble in PF, in ESI and on the day when the person leaves.</li>
        <li><strong>No signature for cash.</strong> Without it, you have no proof that you paid.</li>
      </ul>

      <h2>Before you hire the next person</h2>
      <p>The net pay is not what a person costs you. Add your share of PF and ESI, the bonus, the weekly offs and the time you will spend on training. Then ask how much extra sale that person must bring. The <Link href="/tools/shop-profit-calculator">shop profit calculator</Link> shows what a new salary does to your monthly profit. Our page on <Link href="/topics/team">building a team</Link> helps you decide when it is the right time.</p>
      <p><strong>Please note:</strong> this is a general format. Ask your CA or labour consultant to check your first month’s slips, the parts of the salary and the PF and ESI rules for your business.</p>
    </TemplatePage>
  );
}
