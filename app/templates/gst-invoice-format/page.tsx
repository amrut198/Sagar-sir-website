import Link from "@/components/shared/SiteLink";
import GstInvoiceApp from "@/components/templates/apps/GstInvoiceApp";
import TemplatePage, { templateMetadata } from "@/components/templates/TemplatePage";
import { Table } from "@/components/tools/Prose";

const slug = "gst-invoice-format";
const description = "Fill in a GST invoice format and download it in Word, Excel or PDF. CGST, SGST or IGST is worked out from the place of supply, with the total in words.";
export const metadata = templateMetadata(slug, "GST Invoice Format in Excel, Word and PDF: Free Download", description);

const faqs = [
  { q: "What must a GST invoice contain?", a: "Rule 46 of the CGST Rules asks for the seller’s name, address and GSTIN, a running invoice number and date, the buyer’s details, a description with HSN or SAC code, quantity, taxable value, tax rate and amount, place of supply for a sale to another state, a note on reverse charge, and a signature. This format has a place for each of them." },
  { q: "When do I charge IGST and not CGST and SGST?", a: "Charge IGST when your state and the place of supply are different. When they are the same, the tax is divided equally into CGST and SGST. For goods, the place of supply is usually where the delivery ends." },
  { q: "How many digits of the HSN code do I need?", a: "If your turnover was up to ₹5 crore last year, guides that quote Notification 78/2020 say four digits on bills to registered buyers, and optional on bills to unregistered buyers. Above ₹5 crore it is six digits on every tax invoice." },
  { q: "I am not registered under GST. Can I use this format?", a: "Yes. Choose “Not registered” and the paper becomes a plain bill without tax. Do not print a GST number or charge GST if you are not registered." },
  { q: "What does a composition dealer give?", a: "A bill of supply, without tax. It must carry the words “composition taxable person, not eligible to collect tax on supplies”. Choose the composition option and the line appears by itself." },
  { q: "Does this make an e-invoice with an IRN and QR code?", a: "No. Those come from the government’s invoice portal, for businesses above the notified turnover. If e-invoicing applies to you, use billing software that is connected to the portal." },
  { q: "Can I change an invoice after I have sent it?", a: "Do not edit it quietly. For a smaller amount, GST uses a credit note, and for a larger amount a debit note, both linked to the first invoice. Ask your CA which one fits." },
  { q: "Is a signature necessary?", a: "Yes, by the seller or an authorised person. It can be signed by hand or with a digital signature. Print the paper and sign it, or sign the PDF digitally." },
];

export default function Page() {
  return (
    <TemplatePage
      slug={slug}
      title="GST Invoice Format in Excel, Word and PDF"
      description={description}
      intro="Change the sample to your own sale. The paper works out CGST and SGST or IGST, rounds the total and writes it in words."
      app={<GstInvoiceApp />}
      faqs={faqs}
      faqIntro="Questions that come up when a small business makes its own GST bills."
      checked="23 December 2026"
      sources={[
        { label: "GST Council: tax invoice and other documents", href: "https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Tax_Invoice_and_other_new.pdf" },
        { label: "ICAI study chapter: tax invoice, credit and debit notes", href: "https://idtc-icai.s3.ap-southeast-1.amazonaws.com/download/pdf20/study_material/8._Tax_Invoice.pdf" },
        { label: "GST Council: Notification 78/2020 on HSN digits", href: "https://www.gstcouncil.gov.in/sites/default/files/2024-05/notfctn-78-central-tax-english-2020.pdf" },
        { label: "TaxGuru: mandatory details under Rule 46", href: "https://taxguru.in/goods-and-service-tax/gst-invoice.html" },
        { label: "Smart Bill Book: GST rate slabs, updated November 2026", href: "https://www.smartbillbook.com/guides/gst-rate-slabs" },
      ]}
      cta={{ lead: "The bill is correct.", title: "Now collect the money.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Read about cash flow", href: "/topics/finance" } }}
    >
      <h2>Fill it in this order</h2>
      <p>The first question decides everything below it, so do not skip it. Are you registered, on the composition scheme, or not registered? The paper changes its title and its tax lines to match your answer.</p>
      <ol>
        <li><strong>You.</strong> Use the name on your GST certificate. The first two digits of your GSTIN are your state code, and the form checks that they agree with the state you choose.</li>
        <li><strong>The buyer.</strong> A registered buyer needs his GSTIN on the bill to claim credit. Ask him to send it on WhatsApp and copy it from there. One wrong letter can cost him the credit, and you a week of phone calls.</li>
        <li><strong>The invoice number.</strong> Keep one running series for the year. The number can have 16 characters at most, with letters, digits, a hyphen or a slash.</li>
        <li><strong>The place of supply.</strong> For goods, this is usually the state where the delivery ends.</li>
        <li><strong>The items.</strong> Write the rate before tax. If you give a discount, put it on that line, so that the tax is worked out on the lower value.</li>
      </ol>

      <h2>CGST and SGST, or IGST?</h2>
      <p>This is the mistake that hurts the most, because tax paid under the wrong head has to be sorted out later. The rule itself is short. Compare your state with the place of supply.</p>
      <Table
        caption="For a seller in Maharashtra and an item at 18%"
        head={["Where the goods go", "Tax on the bill"]}
        rows={[["Satara to Karad, both in Maharashtra", "CGST 9% and SGST 9%"], ["Satara to Belagavi, in Karnataka", "IGST 18%"], ["Chandigarh to Chandigarh, a union territory", "CGST 9% and UTGST 9%"]]}
      />
      <p>The buyer pays the same total in each case. Only the names of the taxes change. Services have their own rules for the place of supply, for example when the work is linked to a building or an event. If you serve customers in other states, ask your CA once and note the answer.</p>

      <h2>A worked example</h2>
      <p>The sample is a made-up electrical shop in Satara that sells to a hotel in Karad. Both places are in Maharashtra.</p>
      <ul>
        <li>20 panel lights at ₹340, less 5% discount: ₹6,460</li>
        <li>4 coils of wire at ₹1,450: ₹5,800</li>
        <li>Fitting and testing: ₹3,500</li>
      </ul>
      <p>The taxable value is ₹15,760. At 18%, CGST is ₹1,418.40 and SGST is ₹1,418.40. That makes ₹18,596.80, and the paper rounds it up by 20 paise to ₹18,597.</p>
      <p>Now change the place of supply to Karnataka. The two lines become one IGST line of ₹2,836.80, and the total stays the same.</p>
      <p>The HSN and SAC codes and rates in the sample are there to show you how the paper looks. Fitting done along with the sale of goods can be taxed as one supply. Check the right code and rate for your own items.</p>

      <h2>Which GST rate should you choose?</h2>
      <p>Since 22 September 2025, most goods and services are at 5% or 18%. A smaller list is at 40%, such as aerated drinks and large cars. Gold and silver are at 3%, and some items like fresh milk and vegetables are at 0%. The old 12% and 28% slabs were removed, with a separate path for tobacco products.</p>
      <p>If you have an old Excel bill with 12% or 28% in it, stop using that file. And do not guess a rate from the name of the item. Clothes, for example, can be at 5% or 18% depending on the price of a piece. Look up the HSN code, or send your CA a list of your 20 best sellers and keep the reply on the wall.</p>

      <h2>Tax invoice, bill of supply or plain bill</h2>
      <Table
        caption="The paper you give depends on your registration"
        head={["You are", "You give", "Tax on it"]}
        rows={[["Registered, regular scheme, selling taxable items", "Tax invoice", "Yes"], ["Registered, composition scheme", "Bill of supply with the composition line", "No"], ["Registered, selling only exempt items", "Bill of supply", "No"], ["Not registered", "A plain bill", "No"]]}
      />
      <p>For exempt items under the regular scheme, choose 0% for the item. If the full bill is exempt, ask your CA about the bill of supply format, because this template prints that title only for the composition scheme.</p>

      <h2>What the reverse charge line means</h2>
      <p>In most sales, you collect the tax and pay it to the government. In some notified cases, the buyer pays it directly. Then the bill must say so. Choose Yes, and the format shows the tax separately but leaves it out of the total to pay.</p>
      <p>If you have never heard of reverse charge in your trade, the answer is probably No. Confirm it once, because a wrong Yes means that you did not collect tax that you owe.</p>

      <h2>How to use each file</h2>
      <p><strong>Use the PDF for the customer.</strong> A registered buyer’s accountant will file it, so a clean copy with your signature is what he wants.</p>
      <p><strong>Keep the Excel file for yourself.</strong> It has two sheets. The first is the invoice, where you type two state codes and the tax moves to the correct column. The second is a register for 100 bills with the amount received and the amount still to come. It is the sheet your CA will ask for before each return. Excel rounds the tax on every line, so it can differ from the paper by a few paise.</p>
      <p><strong>Take the Word file</strong> if you want your logo at the top, or a page of warranty terms below the bill. Do the sums here first, because Word does not calculate.</p>

      <h2>Mistakes your CA sees every month</h2>
      <ul>
        <li><strong>Two bills with one number.</strong> It happens when two people make bills from two phones. Give each counter its own prefix, such as A and B.</li>
        <li><strong>A gap in the series.</strong> If you cancel a bill, keep it, write “cancelled” on it and enter it in the register.</li>
        <li><strong>Discount below the total.</strong> If the discount comes after the tax, the tax is on the wrong amount. Put it on the item’s line.</li>
        <li><strong>The buyer’s trade name with somebody else’s GSTIN.</strong> Search the number on the GST portal before the first bill to a new buyer.</li>
        <li><strong>No due date.</strong> A bill that does not say when to pay will be paid last. If a buyer is already late, the <Link href="/tools/msme-interest-calculator">MSME interest calculator</Link> shows what he owes.</li>
      </ul>

      <h2>Before and after the bill</h2>
      <p>The bill should not surprise anybody. Send a <Link href="/templates/quotation-format">quotation</Link> first, with the tax shown, and copy the same item names into the invoice. After the sale, note the payment in the register on the day it comes.</p>
      <p>Some rules on e-way bills and e-invoices change on 1 January 2027. We have listed them in <Link href="/blogs/new-rules-1-january-2027-small-business">seven rule changes for small businesses</Link>.</p>
      <p><strong>Please note:</strong> this is a general format, and it does not replace advice. Ask your CA to check your first invoice, your HSN codes and your rates before you use it every day.</p>
    </TemplatePage>
  );
}
