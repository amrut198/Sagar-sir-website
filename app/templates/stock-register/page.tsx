import Link from "@/components/shared/SiteLink";
import StockRegisterApp from "@/components/templates/apps/StockRegisterApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "stock-register";
const description = "Free stock register format in Excel with formulas. Write what came in and what went out, and see the balance, stock value and what to order now.";
export const metadata = templateMetadata(slug, "Stock Register Format in Excel with Formula (Free)", description);

const faqs = [
  { q: "Is this stock register free to download?", a: "Yes. You can download it in Excel or Word, or print it, as often as you like. There is no sign-up." },
  { q: "How many items can the Excel file hold?", a: "There is room for 100 items and 300 movements. On this page you can enter up to 30 items before you download. You can type the rest in the Excel file." },
  { q: "Does the balance change by itself?", a: "In the Excel file, yes. Write a line in the “In and out” sheet, and the In, Out, Balance and Order columns of that item change. On the printed register you do the sum by hand." },
  { q: "Which rate should I use for the stock value?", a: "Use your purchase rate, without your profit. If you bought the same item at two rates, a simple way is to use the latest one. For your yearly accounts, ask your CA which method you must follow." },
  { q: "Can I keep the register in Marathi?", a: "Yes. Choose Marathi above the paper. The headings, the Excel sheets and the instructions change. You type the item names in the language you like." },
  { q: "What should I do when counted stock and balance do not match?", a: "First look for a bill that was not written. Then check the unit, because a box may have been written as one piece. If you still cannot find it, write the counted number as the new opening stock, and note the reason." },
  { q: "Is this register enough for GST?", a: "A business registered under GST may have to keep stock records with more details, such as goods lost, stolen or given as free samples. Show this format to your CA and add the columns that apply to you." },
  { q: "Will it work on my phone?", a: "You can fill in the form and see the paper on a phone. For the Excel file you need an app that opens spreadsheets, such as Excel or Google Sheets." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="Stock Register Format in Excel with Formula"
      description={description}
      intro="What is on the shelf, what came in, what went out and what must be ordered today? Change the sample below and take the register with you in Excel, Word or on paper."
      app={<StockRegisterApp />}
      faqs={faqs}
      faqIntro="What shop owners ask when they move from memory to a written register."
      checked="23 December 2026"
      cta={{ lead: "The shelf is counted.", title: "Now make it earn.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Read about operations", href: "/topics/operations" } }}
    >
      <h2>What each column tells you</h2>
      <p>The register has thirteen columns, but you write in only a few of them. The others are worked out for you.</p>
      <Table
        caption="Who fills in what"
        head={["Column", "Who fills it", "What it means"]}
        rows={[
          ["Item and unit", "You, once", "The full name and how you count it: piece, kg, bag or box"],
          ["Opening", "You, at the start", "What was on the shelf on the first day"],
          ["In and Out", "You, from your bills", "What you bought and what you sold, used or threw away"],
          ["Balance", "Worked out", "Opening plus in, less out"],
          ["Order when", "You, once", "The number at which you must call the supplier"],
          ["Order?", "Worked out", "Says “Order now” when the balance reaches that number"],
          ["Rate and Value", "You write the rate", "Balance multiplied by your purchase rate"],
          ["Counted and Difference", "You count", "Shows what is missing or extra"],
        ]}
      />

      <h2>Start with ten items on Monday</h2>
      <p>Most stock registers die in the second week, because the owner tried to write 600 items on the first day. Begin with ten. Choose the ones that sell every day, and the ones that cost the most.</p>
      <ol>
        <li>Count these ten items before you open the shop. Write the numbers under Opening.</li>
        <li>Write the unit. If you buy in boxes and sell in pieces, keep the register in pieces.</li>
        <li>Write your purchase rate from the last bill.</li>
        <li>Decide the order level. The next section shows how.</li>
        <li>From that day, write every purchase and the day’s sale of these ten items.</li>
      </ol>
      <p>When this has worked for two weeks, add ten more. After two months the important part of your shop will be on paper, and nobody will have lost a Sunday to it.</p>

      <h2>How to decide the order level</h2>
      <p>You need two numbers: how many you sell in a day, and how many days the supplier takes. Multiply them, and add a few days for safety.</p>
      <blockquote><p>Order level = daily sale × (days to deliver + safety days)</p></blockquote>
      <p>For example, you sell three pouches of oil a day. The supplier comes after four days, and you want two or three days in hand. 3 × 7 is 21, so an order level of 20 is sensible. For an item that comes from another city, keep more days. For milk or bread, a register is of little use, because you order them every day anyway.</p>
      <p>Change the level before a festival. The number that was safe in August will leave you with an empty shelf before Diwali.</p>

      <h2>The sample shop, line by line</h2>
      <p>The kirana shop in the sample is made up. Its register covers 1 to 23 December, and five items are enough to show how it works.</p>
      <ul>
        <li><strong>Oil:</strong> 40 pouches at the start, 48 came, 62 were sold. The balance is 26, and the order level is 20. There is no hurry.</li>
        <li><strong>Wheat flour:</strong> the balance is 9 bags, and the order level is 10. The register says “Order now”.</li>
        <li><strong>Sugar:</strong> the register says 38.5 kg, but the scale says 36 kg. So 2.5 kg are missing.</li>
        <li><strong>Soap:</strong> one piece is missing.</li>
        <li><strong>Tea powder:</strong> only 5 packets are left, against a level of 8. This goes on the order list too.</li>
      </ul>
      <p>The stock of these five items is worth ₹8,711 at the purchase rate. The missing sugar and soap cost ₹136. That is a small amount. But if the same thing happens with 200 items every month, it becomes a salary. Now the owner knows where to look: loose sugar is weighed by hand, so perhaps the scale or the scoop needs attention.</p>

      <h2>Two minutes, twice a day</h2>
      <p><strong>When goods arrive,</strong> do not sign the bill first. Count, then sign, then write the line. If two bags are short, you will notice it while the driver is still at the door.</p>
      <p><strong>When you close the shop,</strong> write what went out. If your billing app gives an item-wise sale, copy the numbers from there. If you bill by hand, put a small mark on a sheet for each piece of your ten items, and add the marks at night.</p>
      <p>Things that are broken, expired, eaten at home or given as a sample also go under Out. Write the reason in place of the bill number. When these are not written, honest staff come under suspicion for goods that the owner took home.</p>

      <h2>Count a little every week</h2>
      <p>You do not have to close the shop for a full day. Count five items every Saturday before opening, and choose different ones each time. Write the number under Counted before you look at the balance. If you see the balance first, your eyes will find that number.</p>
      <p>A difference can have a simple reason. A bill was forgotten, a box was written as a piece, or two sizes were mixed. Look for these first. When the same item is short three weeks in a row, talk about it with the person who handles that shelf, in private and with the register open.</p>

      <h2>How the Excel file works</h2>
      <p>The file has three sheets.</p>
      <ul>
        <li><strong>Items</strong> is the register itself. Yellow cells are for you, and white cells have formulas.</li>
        <li><strong>In and out</strong> is your daily diary. Each line has a date, an item, a quantity and a bill number.</li>
        <li><strong>How to use</strong> has the steps, so that somebody else can also keep the register.</li>
      </ul>
      <p>The two sheets are joined by the name of the item. So “Sugar” and “Sugar, loose” are two different things for Excel. If a name does not match, the last column of the diary tells you that the item is not in the list.</p>
      <p>For a new month, save the file under a new name, such as “Stock January”. Copy the counted stock into Opening, and clear the old lines from the diary. Keep the old file. After a year, twelve such files will show you what really sells in each season.</p>

      <h2>What the register can teach you</h2>
      <p>Look at the Value column once a month and find the largest numbers. Is most of your money in things that move, or in things that have been standing there since last year? Money on a slow shelf is money that you cannot use for the fast one.</p>
      <p>Try a lower price or a small offer for goods that did not move in 60 days, and do not order them again out of habit. Then use the <Link href="/tools/shop-profit-calculator">shop profit calculator</Link> to see which group of products earns the most. A fast item with a thin margin and a slow item with a fat one both need a place, but you should know which is which.</p>

      <h2>Mistakes that make a register useless</h2>
      <ul>
        <li><strong>Writing it from memory on Sunday.</strong> By then you have forgotten two bills. Write on the same day.</li>
        <li><strong>Using the selling price.</strong> The value then includes a profit that you have not earned yet.</li>
        <li><strong>One register, five handwritings.</strong> Let one person write and one person check.</li>
        <li><strong>Changing the balance to match the count.</strong> Then the loss disappears, and nobody will ever look for the reason. Leave the difference visible.</li>
        <li><strong>No order level.</strong> Without it, the register only tells you about the past.</li>
      </ul>
      <p>If you want to see how your sales team brings in the orders that empty these shelves, use the <Link href="/templates/daily-sales-report">daily sales report</Link>. For bills to customers, there is a <Link href="/templates/gst-invoice-format">GST invoice format</Link>. More habits like this one are on our <Link href="/topics/operations">operations page</Link>.</p>
    </TemplatePage>
  );
}
