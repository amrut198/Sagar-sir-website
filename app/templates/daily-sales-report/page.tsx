import Link from "@/components/shared/SiteLink";
import DailySalesApp from "@/components/templates/apps/DailySalesApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "daily-sales-report";
const description = "Daily sales report format in Excel with formulas, for 31 days. Write enquiries, orders, cash and UPI, and see tomorrow’s calls. Free, English or Marathi.";
export const metadata = templateMetadata(slug, "Daily Sales Report Format in Excel with Formula (Free)", description);

const faqs = [
  { q: "Who should fill in the daily sales report?", a: "The person who speaks to the customers. In a small shop it may be you. If you have two salespeople, each of them fills in a separate report, and you read both." },
  { q: "What counts as an enquiry?", a: "Anybody who asked about a product or a price: in the shop, on the phone, on WhatsApp or online. A person who only looked around does not count." },
  { q: "What is a good rate of orders from enquiries?", a: "It is very different for each business. A grocery shop sells to almost everybody who enters. A furniture shop or an interior designer does not. Compare this month with your own last month." },
  { q: "Is credit counted as a sale or as money received?", a: "It is a sale, but the money has not come. That is why the report shows it separately and does not add it to the money received today." },
  { q: "Can I use one Excel file for the full month?", a: "Yes. The Month sheet has a line for each of 31 days, and the totals work themselves out. The One day sheet is for the list of enquiries. Save a copy of it for each day, or clear it and use it again after you have written the totals in the Month sheet." },
  { q: "Can my staff fill it in Marathi?", a: "Yes. Choose Marathi above the paper. The report, the results and the Excel sheets will be in Marathi." },
  { q: "Should I share this report on WhatsApp?", a: "You can send a photo or a PDF to the owner. Remember that it has customers’ names and phone numbers, so do not put it in a large group." },
  { q: "My salesperson says that there is no time for this. What should I do?", a: "Start with only three things: the name, the need and the date of the next call. It takes one line per customer. Add the amounts when the habit is there." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="Daily Sales Report Format in Excel with Formula"
      description={description}
      intro="Who asked today, who bought, how much money came in, and whom should you call tomorrow? One page at closing time answers all four. Change the sample and see your own report."
      app={<DailySalesApp />}
      faqs={faqs}
      faqIntro="What owners and salespeople ask before they start writing the day down."
      checked="23 December 2026"
      cta={{ lead: "You can see every enquiry.", title: "Now win more of them.", primary: { label: "See Sales & Marketing", href: "/courses/sales-marketing" }, secondary: { label: "Read about sales", href: "/topics/sales" } }}
    >
      <h2>One Wednesday in a furniture shop</h2>
      <p>The shop, the people and the amounts in the sample are made up, but you may know the situation. Akash works alone at the counter on 23 December. At nine in the evening the owner calls and asks, “How was the day?” Without a report, Akash would say, “It was good, two orders.”</p>
      <p>With the report in front of him, he can say much more. Six people asked. Two of them ordered, for ₹28,100. The target was ₹40,000, so he was ₹11,900 short. Three people have not decided yet, and together their orders would be worth ₹56,000. Two of these three must be called tomorrow.</p>
      <p>The owner can now help. He knows the man who runs Om Classes, and he offers to call about the 12 benches himself. This would never have happened after “It was good”.</p>

      <h2>What the numbers mean</h2>
      <Table
        caption="The sample day, and the question behind each number"
        head={["Number", "Sample", "What it tells you"]}
        rows={[
          ["Enquiries", "6", "Is your marketing bringing people in?"],
          ["Orders", "2", "Is your selling working?"],
          ["Enquiries that became orders", "33.3%", "Compare it with your own last month"],
          ["Value of the orders", "₹28,100", "Against a target of ₹40,000"],
          ["Still open", "₹56,000", "What you can still win if you call"],
          ["Received today", "₹20,500", "Cash and UPI together, to match with the drawer and the bank"],
          ["Sold on credit", "₹7,600", "Somebody has to collect this"],
        ]}
      />
      <p>Look at two of them together. If enquiries fall and the share of orders stays the same, people are not hearing about you. Work on your <Link href="/topics/marketing">marketing</Link>. If enquiries are fine but fewer people order, listen to what happens at the counter. The problem may be the price, the delivery time or the way the first question is answered.</p>

      <h2>Fill it in as the day goes</h2>
      <p>Do not leave it for the evening. A line takes about 20 seconds when the customer has just left, and you still remember the words.</p>
      <ol>
        <li><strong>Name and need.</strong> “Mrs. Shaikh, study table for two children” is enough. The small detail will help you on the phone tomorrow.</li>
        <li><strong>How they came.</strong> Ask one simple question: “How did you hear about us?” After a month you will know where to spend your money.</li>
        <li><strong>Amount.</strong> Write the price you gave, or your best guess.</li>
        <li><strong>Result.</strong> New, Price given, Order or Lost.</li>
        <li><strong>Next call.</strong> If the person has not decided, there must be a date here. No date means that nobody will call.</li>
      </ol>
      <p>At closing time you need two more minutes. Count the cash, check the UPI total in the app, and write both numbers. Then read the names under “Calls for tomorrow” and put the paper where you will see it in the morning.</p>

      <h2>Do not hide the lost ones</h2>
      <p>Salespeople often write only the good news. Then the report shows that everybody who came also bought, and it teaches you nothing.</p>
      <p>Mr. Deshpande asked for a wardrobe for ₹21,000 and did not buy. Why? If the delivery takes three weeks and he needed it in one, that is worth knowing. When four people in a month leave for the same reason, you have found something to change in your shop.</p>
      <p>So say it clearly to your team: nobody will be scolded for a lost customer who is written down. Ask about the ones who are missing.</p>
      <p>The last line of the report is for this purpose. “Two people asked for delivery on Sunday” may look like nothing. After three weeks of such lines, you may decide to keep one helper for Sunday.</p>

      <h2>The morning call</h2>
      <p>The report has one job above all others: it decides your first hour tomorrow. The list puts the largest amount first. In the sample that is Mr. Pawar with a bed for ₹18,000, and then Mrs. Shaikh with a table for ₹6,800.</p>
      <p>Before you dial, read what the person needed. Then you can begin with, “You were looking for a table where both children can sit. I measured the model we talked about, and it is five feet wide.” This is a very different call from, “Sir, did you decide?”</p>
      <p>If they ask for more time, agree on a day and write the new date. If they say no, write Lost and thank them. A clean list is easier to work with than a long one. When somebody wants the price in writing, send a <Link href="/templates/quotation-format">quotation</Link> on the same day.</p>

      <h2>What is in the Excel file</h2>
      <p>The file has two sheets, and yellow cells are the ones you fill in.</p>
      <ul>
        <li><strong>One day</strong> has 25 lines for enquiries. It counts the orders and adds their value. Write the result exactly as it is in the note on the sheet, or the formula will not find it.</li>
        <li><strong>Month</strong> has one line for each of 31 days. You copy the day’s totals into it. The last line adds up the month and shows the share of enquiries that became orders.</li>
      </ul>
      <p>Why do you have to copy the numbers by hand? Because writing them once more makes you look at them. It takes half a minute, and it is the moment when most people notice that Tuesday was weak again.</p>

      <h2>How to set the target for a day</h2>
      <p>A target that comes from the air does not help anybody. Begin with what the shop needs. Say that your costs and your own salary come to ₹1,20,000 a month, and you keep ₹20 from every ₹100 of sales. Then you need sales of ₹6,00,000. With 26 working days, that is about ₹23,000 a day.</p>
      <p>Your own numbers will be different. The <Link href="/tools/shop-profit-calculator">shop profit calculator</Link> works out the sale you need from your real costs and margin. A Saturday can have a higher target than a Tuesday. What matters is that the salesperson knows the number in the morning, and not only in the evening.</p>

      <h2>Read it for five minutes, every day</h2>
      <p>If you ask for a report and never open it, it will stop within two weeks. Your staff will see that nobody reads it, and they will be right.</p>
      <p>Take five minutes in the morning. Say one good thing about yesterday, ask about one open enquiry, and offer help with one of them. Do not use the paper to shout at somebody in front of others. Once a week, look at the Month sheet together. Ask where the enquiries came from, and which reason for “no” came up most.</p>

      <h2>Mistakes to avoid</h2>
      <ul>
        <li><strong>Counting an order as money.</strong> The order is worth ₹24,500, but the customer paid ₹5,000 today. Write the order in the list, and only the ₹5,000 under cash or UPI.</li>
        <li><strong>Old payments mixed with today’s sale.</strong> If somebody pays an old bill, the money received will be more than today’s sale. That is fine. Write a note so that you remember why.</li>
        <li><strong>Calling everybody “walk-in”.</strong> Then you cannot see which advertisement works.</li>
        <li><strong>Twenty columns.</strong> A report that takes half an hour will not be filled in. Seven columns are enough.</li>
        <li><strong>No date for the next call.</strong> This is the most costly empty box on the page.</li>
      </ul>
      <p>When orders grow, keep an eye on the shelves too. The <Link href="/templates/stock-register">stock register</Link> tells you what to order before a customer asks for something that you do not have. And if you want to improve the conversations behind these numbers, begin with our page on <Link href="/topics/sales">sales</Link>.</p>
    </TemplatePage>
  );
}
