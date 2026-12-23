import Link from "@/components/shared/SiteLink";
import MsmeInterest from "@/components/tools/calculators/MsmeInterest";
import { Table } from "@/components/tools/Prose";
import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import { BANK_RATES, RATES_CHECKED } from "@/lib/tools/msme-interest";
import { parseDate, percent, showDate } from "@/lib/tools/core";

const slug = "msme-interest-calculator";
const description = "Calculate MSME interest on a late payment at three times the RBI bank rate, now 18.75% a year. See the due date, the monthly interest and a letter to send.";
export const metadata = toolMetadata(slug, "MSME Interest Calculator for Delayed Payment (2026 Rate)", description);

const faqs = [
  { q: "What is the MSME interest rate for a delayed payment now?", a: "It is three times the RBI bank rate. The bank rate has been 6.25% since 4 December 2026, so the interest is 18.75% a year, added every month." },
  { q: "From which day does the interest start?", a: "From the day after the due date. Without a written agreement the due date is 15 days after the buyer accepts the goods or the service. With a written agreement it is the agreed date, but never later than 45 days." },
  { q: "The buyer’s order says payment after 90 days. Is that valid?", a: "Not for a registered micro or small supplier. The law allows 45 days at most, so the interest starts on day 46. The calculator applies this limit for you." },
  { q: "Can a trader or a shop use this interest rule?", a: "Trading businesses are usually treated as outside this rule, even when they have Udyam registration. It protects manufacturers and service providers that are micro or small. Ask your CA about your own case." },
  { q: "Is a medium enterprise covered?", a: "No. The late payment sections protect micro and small suppliers. A medium enterprise can still ask for interest if its own contract says so." },
  { q: "Do I have to charge the interest?", a: "The buyer owes it by law, but you decide whether to ask for it. Many suppliers offer to drop the interest if the full bill is paid by a fixed date." },
  { q: "Should GST be part of the unpaid amount?", a: "Most suppliers enter the full unpaid invoice amount, GST included, because that is what the buyer owes. Ask your CA how to show the interest in your own books and in your GST return." },
  { q: "What if the buyer paid a part of the bill?", a: "Work out the interest on the full amount up to the day of that payment. Then start again from that day with the balance. Keep a print of both results with the payment entry." },
  { q: "Where do I file if the buyer still does not pay?", a: "On odr.msme.gov.in, with your Udyam number, the invoices and the proof of delivery. The case goes to the Micro and Small Enterprises Facilitation Council of your state." },
];

export default function Page() {
  return (
    <ToolPage
      slug={slug}
      title="MSME Interest Calculator for Delayed Payment"
      description={description}
      intro="Your buyer has not paid? Enter the bill amount and two dates. You will see the legal due date, the interest up to today and the total you can ask for."
      calculator={<MsmeInterest />}
      faqs={faqs}
      faqIntro="What small suppliers ask before they send the interest calculation to a buyer."
      checked={RATES_CHECKED}
      sources={[
        { label: "MSMED Act, 2006: sections 15 to 24 on delayed payments", href: "https://dpcmsme.com/wp-content/uploads/2020/05/MSMED-ACT-2006.pdf" },
        { label: "RBI: change in the bank rate, December 2026", href: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13777&Mode=0" },
        { label: "Rate history with RBI Handbook figures", href: "https://divingfinance.com/rates/repo-rate/" },
        { label: "TaxGuru: recovering overdue MSME payments", href: "https://taxguru.in/finance/business/msme-45-day-payment-rule-suppliers-guide-recovering-overdue-dues.html" },
        { label: "MSME ODR portal", href: "https://odr.msme.gov.in" },
      ]}
      cta={{ lead: "Stop chasing the same bills.", title: "Fix your cash flow.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Read about cash flow", href: "/topics/finance" } }}
    >
      <h2>How to read the answer</h2>
      <p>The big number is the interest on your bill up to the date you chose. Under it you see the days the buyer was allowed, the rate on that date and the total. Open the monthly table when you want to send the working to the buyer’s accounts department.</p>
      <p><strong>If the answer says “No interest yet”</strong>, the buyer still has time. You can still call and ask on which date the payment is planned. A call before the due date brings in more money than three calls after it.</p>
      <p><strong>If the interest is small</strong>, use it to bargain. “₹2,00,000 by Friday, and we will not ask for the interest” gives the buyer a reason to pay this week.</p>
      <p><strong>If the interest is large</strong>, the bill is probably several months old. Send a formal letter now, and get your papers ready for the online portal.</p>

      <h2>How the MSME interest is calculated</h2>
      <p>The rule is in sections 15 and 16 of the MSMED Act, 2006. It has three parts.</p>
      <ol>
        <li><strong>The due date.</strong> The clock starts when the buyer accepts the goods or the service. Without a written agreement he has 15 days. With one, he has the agreed time, up to 45 days.</li>
        <li><strong>The rate.</strong> It is three times the bank rate that the RBI announces. The bank rate is not the same as the repo rate. It is a little higher, and some online calculators mix the two.</li>
        <li><strong>The monthly rest.</strong> Interest is added to the balance at the end of each month. In the next month, you get interest on that interest too.</li>
      </ol>
      <p>For full months with one rate, the formula looks like this:</p>
      <blockquote><p>Total = bill amount × (1 + 3 × bank rate ÷ 12)<sup>months late</sup></p></blockquote>
      <p>Real bills are rarely that neat. The rate can change in the middle, and the last month is often incomplete. So the calculator goes day by day and uses the rate that applied on each day. The Act does not say how to count a part month or a rate change. Our method is a common one, and you should mention it if you send the table to a buyer.</p>

      <h2>A worked example</h2>
      <p>This is a sample, with a made-up supplier. Prakash makes metal boxes in Bhosari. A company accepts a delivery worth ₹2,00,000 on 1 July 2026. The purchase order says payment in 30 days.</p>
      <ul>
        <li>The due date is 31 July 2026, so the interest starts on 1 August.</li>
        <li>Until 6 October the bank rate is 5.50%, which makes the interest 16.50% a year.</li>
        <li>From 7 October it is 17.25%, and from 4 December it is 18.75%.</li>
        <li>On 23 December the bill is 145 days late, and the interest is about ₹13,890.</li>
      </ul>
      <p>If the company had written “90 days” in the order, Prakash would lose only the days between 30 and 45. The law cuts every longer period down to 45 days.</p>

      <h2>RBI bank rate and MSME interest since 2020</h2>
      <p>If your bill is old, more than one rate applies to it. The calculator uses this list.</p>
      <Table caption={`Checked on ${RATES_CHECKED}`} head={["From", "RBI bank rate", "MSME interest a year"]} rows={[...BANK_RATES].reverse().map(([from, rate]) => [showDate(parseDate(from)), percent(rate, 2), percent(rate * 3, 2)])} />
      <p>The RBI’s next policy decision is due in February 2027. When the rate changes, we add a line here. If you read this page after a new decision, check the date above first.</p>

      <h2>A letter you can send with the result</h2>
      <p>Change the parts in brackets. Send it by email first, and by registered post if there is no reply in a week.</p>
      <blockquote>
        <p><strong>Subject: Payment due for invoice [number]</strong></p>
        <p>Dear [name],</p>
        <p>You accepted our supply of [goods] on [date]. Invoice [number] for ₹[amount] was due on [due date] and is still unpaid.</p>
        <p>We are a registered [micro or small] enterprise, Udyam number [number]. Under sections 15 and 16 of the MSMED Act, 2006, interest at three times the bank rate applies after the due date. Up to today it is ₹[interest]. The monthly working is attached.</p>
        <p>If the full bill amount reaches us by [date], we will not ask for the interest. If not, we will file a claim on the MSME ODR portal.</p>
        <p>We value our work with you and hope to settle this without a claim.</p>
        <p>[Your name, phone number and bank details]</p>
      </blockquote>
      <p>The steps before and after this letter, the papers you need and what the 2026 law changed are in our guide on <Link href="/blogs/msme-late-payment-new-law-2026-recover-money">recovering a late payment</Link>.</p>

      <h2>Why the buyer should take it seriously</h2>
      <p><strong>He cannot deduct the interest.</strong> The Act says that a buyer cannot show this interest as an expense for income tax. So ₹10,000 of interest costs him the full ₹10,000.</p>
      <p><strong>The bill itself can raise his tax.</strong> If he pays a micro or small supplier after the legal time limit, he can deduct the bill only in the year in which he really pays. Under the new Income-tax Act this is section 37(2)(g). Earlier it was section 43B(h).</p>
      <p><strong>A court case needs a deposit.</strong> To challenge an award of the Facilitation Council, the buyer must first deposit 75% of the amount.</p>
      <p>You do not have to threaten anybody with this. One polite line to the accountant is enough, because he knows what it means for his year-end.</p>

      <h2>Mistakes that make a claim weak</h2>
      <ul>
        <li><strong>No proof of delivery.</strong> Take a signature and a date on every challan. The due date depends on it.</li>
        <li><strong>Counting from the invoice date.</strong> The law counts from the day the buyer accepted the goods, which can be later.</li>
        <li><strong>Udyam registration after the supply.</strong> Older bills may not be covered. Register now, before the next delivery.</li>
        <li><strong>One total for ten bills.</strong> Each bill has its own due date. Calculate them one by one, and add the results in your letter.</li>
        <li><strong>An old rate.</strong> Many calculators still show 16.50% or 19.50%. If the buyer’s accountant finds a wrong rate, he will question the whole claim.</li>
      </ul>

      <h2>Before the next bill is late</h2>
      <p>Print your Udyam number and the due date on every invoice. Take an advance from new customers. And keep one hour a week for calls about money, always on the same day. If one buyer is more than a third of your sales, a delay from him can stop your business, so look for a second customer while things are still going well.</p>
      <p>Our page on <Link href="/topics/finance">business finance</Link> shows how a business can make a profit on paper and still have no money in the bank.</p>
      <p><strong>Please note:</strong> this calculator gives an estimate for your letter and your planning. The council or a court decides the final amount. For a large claim, show the result to your CA or lawyer first.</p>
    </ToolPage>
  );
}
