import Link from "@/components/shared/SiteLink";
import ShopProfit from "@/components/tools/calculators/ShopProfit";
import { Table } from "@/components/tools/Prose";
import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";

const slug = "shop-profit-calculator";
const description = "Find your kirana shop profit margin per month. Enter sales, margins and costs to see the real profit, your own pay and the sale you need every day.";
export const metadata = toolMetadata(slug, "Kirana Shop Profit Margin Calculator (Per Month)", description);

const faqs = [
  { q: "What is the profit margin of a kirana shop in India?", a: "Two business guides from July 2026 report an average gross margin of about 8% to 15% for the whole shop. That is before rent, salaries and other costs. We found no official survey, so work out your own figure from your purchase bills." },
  { q: "How much does a kirana shop earn in a month?", a: "It depends on sales, margin and costs. In our sample, a shop that sells ₹3,70,000 a month keeps ₹33,450 after buying the goods, and ₹11,950 after its costs. The owner’s own pay is not yet counted there." },
  { q: "What is the difference between gross profit and net profit?", a: "Gross profit is the sale price minus what you paid for the goods. Net profit is what remains after rent, salaries, electricity, spoiled goods and all other costs." },
  { q: "Is margin the same as markup?", a: "No. If you buy at ₹80 and sell at ₹100, the margin on the selling price is 20%, but the markup on the cost is 25%. Choose the way you count at the top of the form, and the calculator will convert it." },
  { q: "Should I include my own salary?", a: "Yes. Write what you would have to pay another person to run the shop. Without it, a shop can look profitable while you work twelve hours a day for very little." },
  { q: "How do I know my sales by product group?", a: "If you have billing software, look at the category report. If not, note the sales of each group for one normal week and multiply by about 4.3. It is a good start, and you can correct it next month." },
  { q: "Should I enter the sale with GST?", a: "If you are registered under the normal GST scheme, use sales and purchase prices without GST, because the tax is not your income. If you cannot claim the GST on your purchases, treat it as a part of your cost. Ask your CA if you are not sure." },
  { q: "Can I use this for a medical, clothes or hardware shop?", a: "Yes. Change the names of the product groups and enter your own sales and margins. The sums are the same for any shop that buys goods and sells them." },
  { q: "Does a sale on credit count as a sale?", a: "It counts in the profit, but the money is not in your hand yet. If a lot of money is outside, the shop can show a profit here and still have no cash to pay the distributor." },
];

export default function Page() {
  return (
    <ToolPage
      slug={slug}
      title="Kirana Shop Profit Margin Calculator"
      description={description}
      intro="The drawer is full at night, but how much of it is yours? Enter your sales, margins and costs for one month. You will see your profit, your average margin and the sale you need every day."
      calculator={<ShopProfit />}
      faqs={faqs}
      faqIntro="What shop owners ask about margins, costs and their own pay."
      checked="23 December 2026"
      sources={[
        { label: "Vrikso: kirana margins by category, July 2026", href: "https://vrikso.com/blog/kirana-store-profit-margin-india" },
        { label: "Setuverse: category-wise guide to kirana margins, July 2026", href: "https://www.setuverse.com/blog/kirana-store-profit-margins" },
        { label: "Accountune: why published kirana margins get mixed up", href: "https://accountune.com/kirana-store-profit-margin" },
      ]}
      cta={{ lead: "Your shop is busy all day.", title: "Make it pay you.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Read about profit and cash", href: "/topics/finance" } }}
    >
      <h2>How to read the answer</h2>
      <p>The big number is what the shop keeps in a month after buying the goods and paying its costs. The line under it takes away your own pay. Look at that line first.</p>
      <p><strong>If money is left after your pay</strong>, the shop is a real business. It pays you, and it can also save for a new fridge or a second counter.</p>
      <p><strong>If the shop is short after your pay</strong>, you are working for less than you would pay a manager. Many owners live like this for years, because the cash drawer never looks empty.</p>
      <p><strong>If there is a loss before your pay</strong>, more sales alone may not help. Check the margins and the biggest cost before you order more stock.</p>
      <p>Then look at “The sale you need”. Compare the daily figure with your bill book. On the days when you sell less than that, the shop does not cover its costs.</p>

      <h2>Kirana shop profit margin per month</h2>
      <p>There is no single margin for a kirana shop. Rice and oil bring people in and leave very little. Soap, snacks and loose spices leave more. Your average depends on how much you sell of each.</p>
      <p>These are ranges that two Indian business guides reported in July 2026. They come from business blogs, not from an official survey, and the guides do not say if they count on the selling price or on the cost. Use them to compare. Do not use them to plan a loan.</p>
      <Table
        caption="Reported ranges of gross margin, before rent and other costs"
        head={["Product group", "Vrikso", "Setuverse"]}
        rows={[
          ["Atta, rice, sugar and oil", "2% to 8%", "2% to 8%"],
          ["Packed biscuits, snacks and soaps", "8% to 15%", "8% to 15%"],
          ["Personal care and cosmetics", "10% to 20%", "10% to 20%"],
          ["Loose goods, such as spices and dry fruits", "12% to 25%", "15% to 30%"],
          ["Cold drinks", "5% to 12%, with milk and bread", "8% to 12%"],
          ["Whole shop", "8% to 12%", "8% to 15%"],
        ]}
      />
      <p>If your own figure is far below these ranges, look for a reason. You may be buying in small lots at a higher rate, giving discounts that nobody asked for, or losing goods to expiry.</p>

      <h2>Find your real margin from purchase bills</h2>
      <p>You need one evening, a calculator and last month’s distributor bills.</p>
      <ol>
        <li>Take the five products that you sell the most in one group, for example snacks.</li>
        <li>From the bill, write down the price you really paid for one packet. Take away any scheme or free packets.</li>
        <li>Write the price at which you sell it. Use the real price, not the MRP, if you give a discount.</li>
        <li>Take the cost from the selling price. Divide the answer by the selling price, and multiply by 100.</li>
        <li>Do this for all five and take the middle figure for the group.</li>
      </ol>
      <p>For example, you pay ₹44 for a packet and sell it at ₹50. You keep ₹6. That is 6 ÷ 50 × 100, or 12%.</p>
      <p>Free packets change this a lot. If you buy ten packets at ₹44 each and get one free, eleven packets cost you ₹440. One packet now costs ₹40, and the margin becomes 20%. But that is true only if you sell all eleven at the full price.</p>

      <h2>Margin on the selling price or on the cost?</h2>
      <p>This small difference causes many wrong decisions. A distributor often speaks of the margin on your cost. Your average in this calculator is on the selling price, because your sales total is made of selling prices.</p>
      <Table
        caption="The same product, counted in two ways"
        head={["You buy at", "You sell at", "You keep", "On the cost", "On the selling price"]}
        rows={[
          ["₹100", "₹110", "₹10", "10%", "9.1%"],
          ["₹100", "₹125", "₹25", "25%", "20%"],
          ["₹100", "₹150", "₹50", "50%", "33.3%"],
        ]}
      />
      <p>Imagine you add 25% to the cost, and then give a 20% discount for Diwali. You are back at your buying price. You have sold a lot and earned nothing.</p>

      <h2>A worked example</h2>
      <p>These are sample numbers for a made-up shop. They are the same ones you see in the calculator when the page opens.</p>
      <p>The shop sells goods for ₹3,70,000 a month and is open 30 days. Its average margin is 9%, so ₹33,450 is left after paying for the goods. The costs are ₹21,500: rent ₹8,000, a helper ₹7,000, expired goods ₹2,500, electricity ₹2,000, delivery ₹1,000 and other things ₹1,000.</p>
      <ul>
        <li><strong>The shop’s profit is ₹11,950 a month.</strong> That is 3.2% of sales.</li>
        <li><strong>The owner wants ₹15,000 for his work.</strong> The shop is ₹3,050 short.</li>
        <li><strong>To cover the costs,</strong> it must sell ₹7,927 a day. It sells ₹12,333, so that part is safe.</li>
        <li><strong>To cover the costs and his pay,</strong> it must sell ₹13,458 a day.</li>
      </ul>
      <p>He has two ways to fill the gap. He can sell about ₹1,125 more every day. Or he can raise the average margin by one point, which adds ₹3,700 a month without one extra customer. For most small shops, the second one is less tiring.</p>

      <h2>What sells the most may not earn the most</h2>
      <p>In the sample, rice, atta, dal and oil make up almost half of the sales, but only a third of the gross profit. Loose spices and dry fruit are under 7% of the sales. They bring 15% of the profit.</p>
      <p>This does not mean that you should stop selling atta. People come for atta. But decide what they see while they wait. Keep spices, dry fruit and soap at eye level near the counter, and put the heavy sacks at the back. When somebody takes 5 kilos of rice, ask one question: “Do you have enough masala at home?”</p>
      <p>Look at the table under the calculator and choose one group that has a small share of sales and a large share of profit. Give it one more shelf for a month, and then check the numbers again.</p>

      <h2>Expired goods take the profit of many good sales</h2>
      <p>At a margin of 10%, you must sell goods worth ₹1,000 to earn back one packet that cost you ₹100. So a small box of expired biscuits can cost you a full afternoon of work.</p>
      <ul>
        <li>Put new stock behind the old stock, every time.</li>
        <li>On the first of each month, collect everything that will expire in 45 days and keep it in one place near the counter.</li>
        <li>Ask the distributor about returns before you order, and write his answer on the bill.</li>
        <li>Do not buy a big lot only because of a scheme. A free packet that expires is not free.</li>
      </ul>
      <p>Our page on <Link href="/topics/operations">operations</Link> explains how to fix a reorder level, so that you buy enough and not more.</p>

      <h2>Udhari does not show in the profit</h2>
      <p>Suppose you sell ₹12,000 a day and ₹2,000 of it is on credit. The calculator counts the full sale. But after a month, up to ₹60,000 can be lying in the credit notebook, and the distributor wants his money on Monday.</p>
      <p>Give every credit customer a limit and a date. Write the total of the notebook on the first page every Sunday. If somebody has not paid for three months, treat that amount as a cost in “Other costs”. It hurts, but the answer will be honest. You can read more about the gap between profit and cash on our <Link href="/topics/finance">finance page</Link>.</p>

      <h2>Mistakes that make the profit look bigger</h2>
      <ul>
        <li><strong>Counting the sale as income.</strong> Out of ₹12,000 in the drawer, perhaps ₹1,100 is yours before the costs.</li>
        <li><strong>Forgetting goods that go home.</strong> Oil, sugar and soap for your own kitchen are your pay. Write them down.</li>
        <li><strong>Leaving out rent in your own shop.</strong> If you own the place, enter the rent that somebody else would give you.</li>
        <li><strong>Using the festival month.</strong> Take an ordinary month, or the average of three.</li>
        <li><strong>Mixing home and shop money.</strong> If school fees go out of the drawer, no calculator can find your profit.</li>
      </ul>

      <h2>What to do next Monday</h2>
      <p>Pick one thing. Correct the margin of one group from your bills, or clear one shelf of old stock, or call three people from the credit notebook. Then come back here on the first of next month and enter the new numbers. Send the result to yourself on WhatsApp each time, and after six months you will see if the shop is moving in the right direction.</p>
      <p>A small change shows quickly. In the sample shop, if the owner gets one point more on rice, atta, dal and oil and reduces expired goods by ₹1,000, his profit goes from ₹11,950 to ₹14,750 a month.</p>
      <p><strong>Please note:</strong> a loan EMI has two parts, interest and the money you borrowed. We count the full EMI, because it leaves your account every month. Your CA will show only the interest as an expense, so his profit figure can be different.</p>
    </ToolPage>
  );
}
