import Image from "next/image";
import Link from "@/components/shared/SiteLink";
import Prose, { Table } from "../Prose";

/** The long text under the list on /tools. */
export default function ToolsArticle() {
  return (
    <>
      <Prose>
        <h2>Which tool should you open first?</h2>
        <p>Do not run all ten today. Find the line that sounds like your week, and open only that tool.</p>
        <Table
          caption="Your situation and the tool to start with"
          head={["Your situation", "Start with"]}
          rows={[
            ["A buyer has not paid for two months", <Link key="a" href="/tools/msme-interest-calculator">MSME late payment interest</Link>],
            ["You sell all day, but there is no money at the end of the month", <Link key="b" href="/tools/shop-profit-calculator">Shop profit</Link>],
            ["You want a loan to start a unit in Maharashtra", <><Link href="/tools/cmegp-subsidy-calculator">CMEGP</Link>, then <Link href="/tools/pmegp-subsidy-calculator">PMEGP</Link></>],
            ["You will cook, pack or sell food", <Link key="c" href="/tools/fssai-fee-calculator">FSSAI licence and fee finder</Link>],
            ["The idea is ready, but the shop has no name", <Link key="d" href="/tools/business-name-generator">Business name generator</Link>],
            ["You sell online, and returns are eating the profit", <Link key="e" href="/tools/meesho-profit-calculator">Meesho profit</Link>],
            ["You are thinking of cows or goats", <Link key="f" href="/tools/goat-dairy-profit-calculator">Goat and dairy profit</Link>],
            ["You forgot to pay professional tax", <Link key="g" href="/tools/professional-tax-calculator-maharashtra">Professional tax late payment</Link>],
            ["You gave or took money at a monthly rate", <Link key="h" href="/tools/interest-calculator">Interest calculator</Link>],
          ]}
        />

        <h2>Collect these five numbers first</h2>
        <p>Most of the tools ask for some of the same things. Sit down once with your last three months and write them on one page.</p>
        <ol>
          <li><strong>Average monthly sales.</strong> Take them from the bill book or the bank statement, and not from memory.</li>
          <li><strong>Fixed monthly costs.</strong> Rent, salaries, electricity, internet and loan EMI. You pay these even if nobody buys anything.</li>
          <li><strong>Cost of each product or job.</strong> Material, packing, delivery and commission. This part grows when you sell more.</li>
          <li><strong>Money that customers owe you.</strong> Write the names, the amounts and how long each one usually takes.</li>
          <li><strong>Money that you owe suppliers.</strong> Note how many days they give you.</li>
        </ol>
        <p>With this page in your hand, most of the tools take a few minutes. Without it, you will guess, and you will probably guess in your own favour. Everybody does.</p>

        <h2>One tiffin service, four tools</h2>
      </Prose>
      <figure className="mt-6">
        <Image src="/images/women/tiffin.webp" alt="A packed tiffin" width={1200} height={675} sizes="(max-width: 1024px) 92vw, 52rem" className="aspect-video w-full rounded-2xl object-cover" />
        <figcaption className="mt-2 text-sm text-mist">The couple and the numbers in this example are made up. The rules are real.</figcaption>
      </figure>
      <Prose>
        <p>Smita and Ajay want to start a tiffin service for office workers in Thane. They have a kitchen in mind, a list of 18 people who say they will subscribe, and ₹60,000 of savings.</p>
        <p><strong>The licence.</strong> They open the FSSAI finder and choose “Home kitchen, tiffin or dabba service”. Their sales will be far below ₹1.5 crore a year, so they need the basic registration. The government fee is ₹100 a year. Smita had heard of a ₹5,000 agent package, and she closes that chat.</p>
        <p><strong>The loan.</strong> The equipment, containers and first months of running money come to ₹3,00,000. Smita will apply, so she counts in the special category. In the city, CMEGP would mean about ₹15,000 of her own money, ₹2,85,000 from the bank and a subsidy of ₹75,000 that stays in the bank for three years. She now knows that this is a loan with a subsidy, and not free money.</p>
        <p><strong>The sale they need.</strong> The kitchen, gas, electricity and one helper cost ₹38,000 a month. A tiffin sells for ₹110 and costs ₹65 to make and deliver. The shop profit tool shows that they need sales of about ₹93,000 a month to cover the costs. That is about 33 tiffins on each of 26 days. They have 18 people. So they need 15 more before they take the kitchen on rent.</p>
        <p><strong>The bill that comes late.</strong> One company wants to pay at the end of every second month. Ajay checks the MSME interest tool and sees that the law allows 45 days at most, even with a written agreement. He offers the company a small discount for paying in advance, and it agrees.</p>
        <p>All of this took them one evening at the kitchen table, before they paid a single rupee of rent.</p>

        <h2>Thirty minutes on the first Sunday</h2>
        <p>One calculation helps you once. A small habit helps you every month. Take your bill book, bank statement and udhari register, make a cup of tea and do this:</p>
        <ol>
          <li>Update the five numbers.</li>
          <li>Run the shop profit tool and write down one figure: what was left after your own salary.</li>
          <li>Look at the bills that are more than 45 days old, and call the first name on that list on Monday.</li>
          <li>Write one decision. A price to change, a cost to cut, or a product to stop.</li>
        </ol>
        <p>Keep the results in the same notebook. After six months you will see something that no single result can show you, such as a margin that falls a little every month.</p>

        <h2>Mistakes that give you a wrong answer</h2>
        <ul>
          <li><strong>Comparing the EMI with sales.</strong> Every loan looks easy next to your total sales. Compare it with what is left after all costs.</li>
          <li><strong>Forgetting your own salary.</strong> If you work twelve hours a day for free, the shop looks better than it is.</li>
          <li><strong>Using the Diwali month.</strong> Your best month is not your normal month. Take the average of several, and include a slow one.</li>
          <li><strong>Mixing margin and markup.</strong> You buy for ₹80 and sell for ₹100. Your margin is 20% of the price, but the markup is 25% of the cost. The shop profit page explains which one to enter.</li>
          <li><strong>Running the numbers only once.</strong> Do it again when the rent, the price of material or your biggest customer changes.</li>
        </ul>

        <h2>How we check the figures</h2>
        <p>The profit tools use ordinary arithmetic, and each page explains the formula. The scheme, tax and licence tools depend on rules that change, so we look for the original paper: the government order, the Act, the department’s fee table or the RBI circular.</p>
        <p>This matters more than you would think. While we were building these tools, we found many websites with the CMEGP subsidy limits for service and manufacturing units the wrong way round. Several still show the old due date for professional tax, and the old ₹12 lakh limit for food registration. If your answer here is different from another website, open the source on our page and see for yourself.</p>
        <p>Every page shows the date on which we last checked it. When something could not be confirmed, we say so on the page.</p>

        <h2>What to do when the answer is bad</h2>
        <p>Sooner or later one of these tools will show you a number that you do not like. Do not close the page and hope. Change one input at a time and see which change helps the most.</p>
        <ul>
          <li><strong>The shop makes a loss.</strong> Raise the margin on your slowest product group by 1%, and look at the profit again. Then try a lower electricity bill. You will soon see which one is worth your effort.</li>
          <li><strong>The EMI is too heavy.</strong> Reduce the project first. A second machine can wait for a year. A longer loan makes the EMI smaller, but you will pay more interest in total.</li>
          <li><strong>The farm fails the bad-year test.</strong> Start with half the animals. You will learn the work, and a disease or a fall in price will cost you less.</li>
          <li><strong>The interest on an old bill is large.</strong> This is good news for your bargaining. Ask for the bill amount this week, and offer to let the interest go.</li>
        </ul>
        <p>Then write down the version you believe in, with the date. When you talk to your family or the bank, you will have one clear plan to show them.</p>

        <h2>What a calculator cannot tell you</h2>
        <p>It cannot tell you if people will buy from you, if the location is right, or if your partner will still be there next year. It also cannot decide a loan or a subsidy. The bank, the District Industries Centre or your CA will do that.</p>
        <p>Use the numbers to prepare better questions. If the result worries you, it is good that you saw it today, and not on the day when an EMI bounces. The <Link href="/courses/business-1.0">Business 1.0 course</Link> explains in Marathi how to work on pricing, cash flow and investment, one step at a time. For more reading, start with <Link href="/topics/finance">finance and cash flow</Link> or our <Link href="/blogs">blog</Link>.</p>
      </Prose>
    </>
  );
}
