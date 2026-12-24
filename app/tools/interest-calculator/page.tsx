import Link from "@/components/shared/SiteLink";
import Interest from "@/components/tools/calculators/Interest";
import { Table } from "@/components/tools/Prose";
import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import { rupees } from "@/lib/tools/core";

const slug = "interest-calculator";
const description = "Vyaj calculator for 1, 2 or 3 rupees interest per ₹100 a month. See the interest on ₹50,000, ₹1 lakh or any amount between two dates, simple or compound.";
export const metadata = toolMetadata(slug, "Vyaj Calculator: 2 Rupees Interest Monthly, Date to Date", description);

const RATES = [1, 1.5, 2, 3];
const AMOUNTS = [10000, 50000, 100000];

const faqs = [
  { q: "How much is 2 rupees interest on ₹1 lakh?", a: "₹2,000 for one month and ₹24,000 for one year with simple interest. “2 rupees interest” means ₹2 on every ₹100 for a month, which is 24% a year." },
  { q: "Is 2 rupees interest the same as 2 percent?", a: "It is 2 percent a month. A bank tells you the rate for a year, so multiply the monthly number by 12 before you compare. 2% a month is 24% a year." },
  { q: "How do I calculate interest from one date to another?", a: "Count the full months between the two dates, then the days that are left. Divide those days by 30 and add them to the months. Multiply by the interest for one month. The calculator does this when you enter the two dates." },
  { q: "Should I count the first day and the last day?", a: "The calculator counts the days between the two dates, so the day the money was given is not a day of interest. If both sides agreed on something else, move one date by a day." },
  { q: "What is the difference between simple and compound interest?", a: "With simple interest you pay only on the amount you took. With compound interest, unpaid interest is added to that amount, and you pay interest on it too. Over a few months the difference is small. Over years it becomes large." },
  { q: "I paid some money in between. How is it counted?", a: "The payment first covers the interest due up to that day. Whatever is left of it reduces the amount you took, so the interest after that day is lower. Enter up to three payments in the calculator." },
  { q: "Can a money-lender in Maharashtra charge compound interest?", a: "Section 31 of the Maharashtra Money-Lending (Regulation) Act, 2014 does not allow it for lenders under that Act. It also says that the total interest cannot be more than the amount first borrowed. Banks have their own rules." },
  { q: "Can I use this for a gold loan or a bank loan?", a: "Only for a rough idea. Banks and gold loan companies have their own way of counting days, and they add charges. Ask for their statement. A loan with a fixed monthly EMI needs an EMI calculator, because the balance falls every month." },
  { q: "Are my numbers saved?", a: "No. The calculation happens on your phone or computer. We do not receive the amount, the dates or a name. The result leaves your device only if you copy it or send it on WhatsApp yourself." },
];

export default function Page() {
  return (
    <ToolPage
      slug={slug}
      title="Vyaj Calculator: Monthly Interest per ₹100"
      description={description}
      intro="Somebody gave you money at “two rupees interest”? Enter the amount, the rate and two dates. You will see the interest, the total and how it compares with a yearly rate."
      calculator={<Interest />}
      faqs={faqs}
      faqIntro="What people ask when they settle money with a friend, a supplier or a lender."
      checked="23 December 2026"
      sources={[
        { label: "Maharashtra Money-Lending (Regulation) Act, 2014 (India Code)", href: "https://www.indiacode.nic.in/bitstream/123456789/19683/1/20148.pdf" },
        { label: "Section 31 of the Act: limits on interest", href: "https://lawgist.in/states/maharashtra/maharashtra-moneylending-regulation-act-2014/31" },
        { label: "Bombay High Court, 2019: Fauzan Shaikh v. State of Maharashtra", href: "https://indiankanoon.org/doc/135697541/" },
      ]}
      cta={{ lead: "Borrow with a plan.", title: "Know your cash flow first.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Read about business finance", href: "/topics/finance" } }}
    >
      <h2>What “two rupees interest” means</h2>
      <p>In Maharashtra, people often tell the interest in rupees and not in percent. “Two rupees” means ₹2 of interest on every ₹100, for one month. In Marathi this interest is called vyaj, and in Hindi byaj. The rate per ₹100 is known as shekda.</p>
      <p>It sounds small, because two rupees is a small coin. But the ₹2 comes back every month. In a year it is ₹24 on every ₹100, so the yearly rate is 24%. This is the number you need when you compare it with a bank or a credit society.</p>
      <p>To change one into the other, use a simple rule:</p>
      <ul>
        <li>Rupees per ₹100 a month × 12 = percent a year</li>
        <li>Percent a year ÷ 12 = rupees per ₹100 a month</li>
      </ul>
      <p>So a loan at 12% a year is the same as one rupee per ₹100, and 18% a year is one and a half rupees.</p>

      <h2>Interest for one month at common rates</h2>
      <p>Look for your amount and rate. If your amount is ₹3 lakh, take the ₹1 lakh line and multiply by three.</p>
      <Table
        caption="Simple interest for one month"
        head={["Rate per ₹100", ...AMOUNTS.map((a) => `On ${rupees(a)}`), "Rate a year"]}
        rows={RATES.map((r) => [`₹${r}`, ...AMOUNTS.map((a) => rupees((a * r) / 100)), `${r * 12}%`])}
      />

      <h2>The formula for simple interest</h2>
      <p>You can check the answer with a pen and paper. For a monthly rate, the formula is:</p>
      <blockquote><p>Interest = amount ÷ 100 × rate per ₹100 × number of months</p></blockquote>
      <p>For a yearly rate, it is the one from school:</p>
      <blockquote><p>Interest = amount × yearly rate ÷ 100 × number of years</p></blockquote>
      <p>The dates are where most arguments begin. If money was taken on 10 January and returned on 23 December, how many months is that? Our calculator offers two ways, and you should choose the one that both sides accept.</p>
      <ol>
        <li><strong>Full months, and 30 days for a part month.</strong> From 10 January to 10 December is 11 full months. The 13 days after that are 13 ÷ 30 of a month. The total is 11.43 months. Many people settle private loans in this way.</li>
        <li><strong>Real days in a year of 365.</strong> The same period has 347 days. The interest for one year is divided by 365 and multiplied by 347. Banks usually count by days.</li>
      </ol>
      <p>The difference is mostly a few rupees. Decide on the method before you give the money, and nobody will argue about it later.</p>

      <h2>A worked example with real dates</h2>
      <p>This is a sample. Meena runs a small tailoring shop. On 10 January 2026 she takes ₹50,000 from a relative at two rupees per ₹100. She wants to settle it on 23 December 2026.</p>
      <ul>
        <li>Interest for one month: ₹50,000 ÷ 100 × 2 = ₹1,000</li>
        <li>Time: 11 months and 13 days, or 11.43 months</li>
        <li>Interest: about ₹11,433</li>
        <li>Total to return: about ₹61,433</li>
      </ul>
      <p>If they count the real days, the interest is about ₹11,408. That is ₹25 less.</p>
      <h3>What if she pays some money in July?</h3>
      <p>On 10 July, after the summer orders, Meena gives back ₹16,000. Six months of interest is due on that day, which is ₹6,000. The payment covers it first. The other ₹10,000 reduces the loan from ₹50,000 to ₹40,000.</p>
      <p>From 10 July, the interest is only ₹800 a month. By 23 December it comes to about ₹4,347 more, and she has about ₹44,347 left to pay. Her total interest falls from ₹11,433 to about ₹10,347.</p>
      <p>You can see each step in the calculator. Open “Money paid back in between”, enter the date and the amount, and then open the working under the answer.</p>

      <h2>Simple or compound: check this before you agree</h2>
      <p>With simple interest, the interest never earns interest. With compound interest, it is added to the balance. If it is added every month, the balance grows fastest.</p>
      <p>Here is what happens to ₹1,00,000 at two rupees per ₹100 if nobody pays anything for three years.</p>
      <Table
        caption="₹1,00,000 at ₹2 per ₹100 a month, after three years"
        head={["Type of interest", "Interest", "Total"]}
        rows={[["Simple", "₹72,000", "₹1,72,000"], ["Compound, added every year", "₹90,662", "₹1,90,662"], ["Compound, added every month", "₹1,03,989", "₹2,03,989"]]}
      />
      <p>The rate is the same in all three lines. In the last one, the money has doubled in three years. So do not ask only “how many rupees?” Ask also, “Is it simple or compound?” and “When is the interest added?”</p>

      <h2>How to compare with a bank</h2>
      <p>First, change the monthly rate into a yearly one. Then ask the bank or the credit society for three things: the interest rate for a year, the processing fee, and any other charge you must pay to get the loan.</p>
      <p>A bank loan with an EMI works in a different way. You return a part of the amount every month, so you pay interest on a smaller balance each time. A private loan often has the same balance until the end. At the same yearly rate, the loan with an EMI costs you less in rupees, but you need money every month to pay it.</p>
      <p>A bank also takes longer and asks for papers. A private loan comes in a day. That speed has a price, and the yearly rate shows you how high it is. If you need money for a new unit, look at <Link href="/tools/cmegp-subsidy-calculator">CMEGP</Link> and <Link href="/tools/pmegp-subsidy-calculator">PMEGP</Link> first, because a part of the cost can come as a subsidy.</p>

      <h2>What the law in Maharashtra says</h2>
      <p>Helping a relative or a friend once with money is one thing. Lending money as a business is another. Under the Maharashtra Money-Lending (Regulation) Act, 2014, a person needs a licence to run a money-lending business. The licence is for a certain area and has conditions.</p>
      <p>Section 31 of the Act also puts limits on such lenders:</p>
      <ul>
        <li>The government fixes the highest interest rate they can charge, with separate limits for loans with security and without it.</li>
        <li>They cannot charge compound interest.</li>
        <li>They cannot recover more interest in total than the amount first given as the loan.</li>
      </ul>
      <p>If you borrow from a private lender, you can ask to see the licence. If you have already paid more than these limits allow, talk to a lawyer, or to the office of the Registrar of Money-Lenders in your district. We are not lawyers, and the calculator will not tell you if a rate is legal.</p>

      <h2>Write it down, even with family</h2>
      <p>Most fights over money begin because two people remember two different things. A page with these lines prevents that:</p>
      <ul>
        <li>The full names and phone numbers of both people</li>
        <li>The amount, in numbers and in words</li>
        <li>The date, and how the money was given</li>
        <li>The rate, written in both ways: “₹2 per ₹100 a month, that is 24% a year”</li>
        <li>Simple or compound, and how you will count the days</li>
        <li>The date by which the money should come back</li>
        <li>Both signatures, and one witness if possible</li>
      </ul>
      <p>Give the money by bank transfer or UPI, not in cash. Then the date and the amount are proved without any argument. When some money comes back, send a message the same day: “Received ₹16,000 today. ₹6,000 for interest, ₹10,000 for the loan. ₹40,000 is left.” Tax rules also limit large loans in cash, so ask your CA before you give or take one.</p>

      <h2>Mistakes that cost money</h2>
      <ul>
        <li><strong>Comparing 2 with 12.</strong> Two rupees a month looks lower than a bank’s 12%, but it is 24% a year. Compare a year with a year.</li>
        <li><strong>Paying only the interest for years.</strong> At two rupees per ₹100, you pay back the full amount as interest in 50 months, and you still owe the loan.</li>
        <li><strong>Forgetting the small payments.</strong> If you gave ₹5,000 at Diwali and nobody wrote it down, you will pay it again.</li>
        <li><strong>Taking a private loan for a slow business.</strong> Look at your profit first. If a loan costs 24% a year and the goods you buy with it earn less than that, you work for the lender.</li>
        <li><strong>Using a loan to cover late customers.</strong> It is better to collect the money they owe you. If you are a registered micro or small supplier, our <Link href="/tools/msme-interest-calculator">MSME interest calculator</Link> shows what a late buyer must add to your bill.</li>
      </ul>

      <h2>Before you borrow for the business</h2>
      <p>Write one line: “I need ₹___ for ___, and it will bring me ₹___ a month from ___.” If you cannot fill in the last two blanks, wait a week. Then add the monthly interest to your costs and see what is left. Our <Link href="/tools/shop-profit-calculator">shop profit calculator</Link> helps with that, and the page on <Link href="/topics/finance">business finance</Link> explains how to keep cash for slow months.</p>
      <p><strong>Please note:</strong> the answer is an estimate for settling accounts between people. If you have a loan agreement or a statement from a lender, follow the method written there.</p>
    </ToolPage>
  );
}
