import Link from "@/components/shared/SiteLink";
import ProfessionalTax from "@/components/tools/calculators/ProfessionalTax";
import { Table } from "@/components/tools/Prose";
import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import { PT_CHECKED } from "@/lib/tools/professional-tax";

const slug = "professional-tax-calculator-maharashtra";
const description = "PTRC late payment interest calculator for Maharashtra. Work out interest and late fee for PTRC monthly, PTRC yearly and PTEC, with the 2026 due dates.";
export const metadata = toolMetadata(slug, "PTRC Interest Calculator Maharashtra: Late Fee and PTEC", description);

const faqs = [
  { q: "What is the interest on a late professional tax payment in Maharashtra?", a: "It is simple interest on the unpaid tax: 1.25% for the first month, 1.5% each for the second and third months, and 2% for every month after that. A part of a month counts as a full month." },
  { q: "What is the due date for the monthly PTRC return now?", a: "The 15th of the month. The tax on April salaries, paid in April or May, goes in the May return, which is due on 15 May. Before the notification of 28 February 2026 it was the last day of the month." },
  { q: "Is the PTEC due date 30 June or 31 March?", a: "It is 31 March of the same financial year. The date in section 8 of the Act was changed in 2019. Many websites still show 30 June or 15 June. For 2026-27, the last date is 31 March 2027." },
  { q: "How much is the late fee for a PTRC return?", a: "₹200 if you file within 30 days after the due date, and ₹1,000 if you file later than that. It is charged for each return, so six late monthly returns can mean ₹6,000." },
  { q: "Do I have to file a return if no tax is due?", a: "If you hold a PTRC number, ask your accountant before you skip a return. A late return can bring a fee even when the tax is zero. Enter 0 as the tax in the calculator to see only the late fee." },
  { q: "Will I also have to pay the 10% penalty?", a: "Not automatically. The department must first send a notice and give you a chance to explain. If it finds no reasonable cause for the delay, it can add a penalty of 10% of the tax due. The calculator does not include it." },
  { q: "I never took a PTEC number. What do I pay now?", a: "The tax for each year you missed, and interest at a flat 1.25% a month from 1 July of that year. Choose PTEC and then “No, I enrolled late”. Calculate every year separately and add the totals." },
  { q: "Can I recover the interest from my employees?", a: "The interest and the late fee are the result of the employer’s delay, so treat them as a cost of the business. From the salary you should cut only the tax itself, in the month in which it applies." },
];

export default function Page() {
  return (
    <ToolPage
      slug={slug}
      title="PTRC and PTEC Interest Calculator, Maharashtra"
      description={description}
      intro="Missed a PTRC or PTEC payment? Choose the month or year, enter the tax and the date you will pay. You will see the last date, the interest and the late return fee."
      calculator={<ProfessionalTax />}
      faqs={faqs}
      faqIntro="What owners and accountants ask when a professional tax payment is late."
      checked={PT_CHECKED}
      sources={[
        { label: "Maharashtra Profession Tax Act, 1975 (official text): sections 6, 8, 9 and 10", href: "https://cdnbbsr.s3waas.gov.in/s36a4cbdaedcbda0fa8ddc7ea32073c475/uploads/2026/02/202602161497231504.pdf" },
        { label: "Maharashtra Profession Tax Rules, 1975 (official text): rules 11 and 11C-1", href: "https://mahagst.gov.in/public/uploads/mvatservices/1760342379Maharashtra%20Profession%20Tax%20Rules,%201975%20_OCR.pdf" },
        { label: "Notification of 28 February 2026: new PTRC due dates", href: "https://www.mahagst.gov.in/public/uploads/mvatservices/1772710759_PT%20Notification%2028.2.2026.pdf" },
        { label: "SCC Online: one-time relief for the March 2026 deadlines", href: "https://www.scconline.com/blog/post/2026/03/20/maharashtra-state-tax-department-notifies-profession-tax-relief-march-2026/" },
      ]}
      cta={{ lead: "Never miss a due date again.", title: "Put your business in order.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Read about your team", href: "/topics/team" } }}
    >
      <h2>How to read the answer</h2>
      <p>The big number is what the delay costs you: the interest and the late return fee together. The rows under it show each part, and the last row is the full amount to pay, with the tax included.</p>
      <p><strong>If the fee is bigger than the interest</strong>, the tax amount is small and the return is the real problem. This is common in a shop with three or four employees. File the return first, because the fee goes from ₹200 to ₹1,000 after 30 days.</p>
      <p><strong>If the interest is bigger</strong>, look at the month-by-month table. From the fourth month, each month costs 2% of the tax. Waiting until the end of the year only makes the bill larger.</p>
      <p><strong>If a new month begins tomorrow</strong>, try paying today. One day into a new month costs the same as the whole month.</p>

      <h2>PTRC and PTEC: which one is yours?</h2>
      <p>The names are similar, and many owners have both numbers without knowing the difference.</p>
      <Table
        caption="The two kinds of professional tax in Maharashtra"
        head={["", "PTRC", "PTEC"]}
        rows={[
          ["Who pays", "An employer, for the staff", "The business, firm or professional, for itself"],
          ["Where the money comes from", "Cut from the salary", "Your own pocket"],
          ["How much", "₹175 to ₹300 a month per employee, by salary", "₹2,500 a year for most businesses"],
          ["Return", "Monthly or yearly", "No return, only the payment"],
          ["Late return fee", "₹200 or ₹1,000", "None"],
        ]}
      />
      <p>If you have a registered business and also pay salaries on which the tax applies, you will normally need both.</p>

      <h2>The due dates, before and after the 2026 change</h2>
      <p>On 28 February 2026 the state changed rule 11 of the Profession Tax Rules. The dates for employers moved forward by about two weeks. The date for PTEC did not change.</p>
      <Table
        caption={`Checked on ${PT_CHECKED}`}
        head={["Payment", "Earlier", "Now"]}
        rows={[
          ["PTRC, monthly return", "Last day of the month", "15th of the month"],
          ["PTRC, yearly return", "31 March", "15 March"],
          ["PTEC", "31 March", "31 March"],
        ]}
      />
      <p>The yearly return is for employers whose tax in the previous year was below ₹1,00,000. It covers the salaries of March to February. If the tax was ₹1,00,000 or more, you file every month.</p>
      <p>The monthly return follows the month after the salary month. Salaries for April, paid in April or May, go in the May return. So the tax on them was due on 15 May 2026, and one year earlier on 31 May 2025. The calculator knows both rules and chooses the right one for the month you select.</p>
      <p>Two cases need your own date. If you pay a salary very late, for example April’s salary in June, it goes in the June return. And in your first year of registration, other rules apply. In both cases, choose “Another date” in the form.</p>
      <p>The notification does not give a separate starting date. We have used the new dates from the March 2026 return onwards, which is also how the department’s relief for March 2026 treated them.</p>

      <h2>How the interest is calculated</h2>
      <p>The interest is simple. It is always charged on the unpaid tax, and never on earlier interest. The rate goes up as the delay grows.</p>
      <Table
        caption="Interest under rule 11C-1, for each month or part of a month"
        head={["Late month", "Rate for that month", "Total so far"]}
        rows={[["1st", "1.25%", "1.25%"], ["2nd", "1.5%", "2.75%"], ["3rd", "1.5%", "4.25%"], ["4th", "2%", "6.25%"], ["5th", "2%", "8.25%"], ["6th", "2%", "10.25%"], ["12th", "2%", "22.25%"]]}
      />
      <p>The higher rate does not go back to the first month. In the fifth month you pay 2% for that month, while the first month stays at 1.25%. Some calculators use 1.25% for every month and show too little. Others use 2% for all of them and show too much.</p>
      <p>The law says “each month or part thereof”, but it does not say if a month means a calendar month. We count from date to date. If the last date was 15 May, the first late month runs from 16 May to 15 June. Your portal or your officer may count in another way, so treat our figure as a close estimate.</p>

      <h2>A worked example</h2>
      <p>This is a sample, with a made-up business. Sameer runs a workshop in Chakan with 20 employees. Each of them earns more than ₹10,000 a month, so the tax on April salaries is 20 × ₹200 = ₹4,000. The return was due on 15 May 2026. In the middle of a big order, everybody forgets it. Sameer finds out and pays on 5 October.</p>
      <ul>
        <li>The payment is 143 days late, which counts as 5 months.</li>
        <li>The interest is 1.25% + 1.5% + 1.5% + 2% + 2% = 8.25% of ₹4,000, which is ₹330.</li>
        <li>The return is more than 30 days late, so the fee is ₹1,000.</li>
        <li>Sameer pays ₹4,000 + ₹330 + ₹1,000 = ₹5,330.</li>
      </ul>
      <p>If Sameer had filed by 14 June, the delay would have cost ₹50 in interest and a ₹200 fee. The other ₹1,080 is the price of not checking for four more months.</p>
      <p>For PTEC the picture is different. Suppose Sameer also missed the ₹2,500 for 2025-26, which was due on 31 March 2026, and pays it on 23 December 2026. That is 9 months, or 16.25%. The interest is ₹406.25, and there is no return fee.</p>

      <h2>How much to cut from each salary</h2>
      <p>If you are not sure about the tax amount itself, start with this table. It shows the monthly tax for one employee.</p>
      <Table
        caption="Monthly professional tax on salaries in Maharashtra"
        head={["Monthly salary", "Men", "Women"]}
        rows={[
          ["Up to ₹7,500", "Nil", "Nil"],
          ["₹7,501 to ₹10,000", "₹175", "Nil"],
          ["₹10,001 to ₹25,000", "₹200 (₹300 in February)", "Nil"],
          ["Above ₹25,000", "₹200 (₹300 in February)", "₹200 (₹300 in February)"],
        ]}
      />
      <p>The February amount is higher so that the total for the year becomes ₹2,500. If your software cuts ₹200 in February too, the return will be short by ₹100 for each employee.</p>

      <h2>What to do when several months are late</h2>
      <ol>
        <li><strong>Make a list of the open returns.</strong> Write the salary month, the tax and the last date for each one.</li>
        <li><strong>Calculate every return separately.</strong> Each has its own due date, so one total for the year will give a wrong answer.</li>
        <li><strong>File the newest late return first</strong> if it is still inside 30 days. You save ₹800 on that one.</li>
        <li><strong>Then clear the old ones.</strong> Their fee will not rise any more, but the interest grows by 2% a month.</li>
        <li><strong>Keep the challan and the filed return together.</strong> The Act does not treat a return as properly filed without proof of the full payment.</li>
        <li><strong>Check for relief.</strong> The state sometimes removes the late fee for a short period. In 2026 there was such a relief for the change of dates, and the interest was still payable.</li>
      </ol>
      <p>If you have received a notice, do not only pay and forget it. Reply in writing before the date in the notice, and explain the reason with proof. The 10% penalty depends on whether there was a reasonable cause.</p>

      <h2>Common mistakes</h2>
      <ul>
        <li><strong>Paying PTEC in June.</strong> The date has been 31 March since the 2019 change. An old reminder in your calendar can cost you interest every year.</li>
        <li><strong>Paying the tax but not filing the return.</strong> These are two steps. The fee depends on the return.</li>
        <li><strong>Using the last day of the month.</strong> For returns after February 2026, the 15th is the last date.</li>
        <li><strong>Thinking that Udyam or GST registration covers it.</strong> Professional tax is separate, with its own numbers.</li>
        <li><strong>Leaving it with one person.</strong> When the accountant is on leave, nobody files. Write the date where two people can see it.</li>
      </ul>

      <h2>A reminder that costs nothing</h2>
      <p>Put a repeating reminder on your phone for the 10th of every month, called “Professional tax”. That leaves five days for a holiday, a slow portal or a wrong password. Add another one on 15 March for PTEC. If you have staff, make it one person’s job and ask to see the challan. Our page on <Link href="/topics/team">building a team</Link> explains how to hand over a job like this and still know that it was done.</p>
      <p>If the money was not in the bank on the due date, the problem is bigger than one tax. Read how <Link href="/topics/finance">cash flow</Link> works. If a customer’s late payment caused it, you can work out what he owes you with the <Link href="/tools/msme-interest-calculator">MSME interest calculator</Link>.</p>
      <p><strong>Please note:</strong> this calculator gives an estimate based on the rules we checked on {PT_CHECKED}. The department’s portal decides the final amount. For old years or a notice, speak to your CA or tax consultant.</p>
    </ToolPage>
  );
}
