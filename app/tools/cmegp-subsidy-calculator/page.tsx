import Link from "@/components/shared/SiteLink";
import Cmegp from "@/components/tools/calculators/Cmegp";
import { Table } from "@/components/tools/Prose";
import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import { CMEGP_CHECKED } from "@/lib/tools/cmegp";

const slug = "cmegp-subsidy-calculator";
const description = "CMEGP loan calculator for Maharashtra. Enter the project cost to see your subsidy, own share, bank loan and EMI, with the limits of the 2025 order.";
export const metadata = toolMetadata(slug, "CMEGP Loan Calculator Maharashtra: Subsidy and EMI", description);

const faqs = [
  { q: "How much subsidy does CMEGP give?", a: "15% to 35% of the cost that counts. A general applicant gets 15% in a city and 25% in a rural area. A special category applicant gets 25% and 35%. The highest amount is ₹17.5 lakh, for a manufacturing unit in a rural area." },
  { q: "What is the maximum project cost?", a: "₹1 crore for manufacturing, and ₹50 lakh for service and agri-allied units. The subsidy counts only the first ₹50 lakh for manufacturing and the first ₹20 lakh for service." },
  { q: "Is the subsidy paid into my own account?", a: "No. The bank keeps it in a term deposit for three years. If the unit is running and you have paid on time, it is then taken off your loan." },
  { q: "Is there an upper age limit?", a: "The portal’s FAQ gives only a minimum age of 18. The older limit of 45 years still appears in the guidelines file and on many websites, but the 2025 order removed it." },
  { q: "Can I use CMEGP to expand my existing business?", a: "No. It is only for a new unit. A unit that has already taken PMEGP or another government subsidy cannot apply either." },
  { q: "Can husband and wife both take a CMEGP loan?", a: "No. Under this scheme a family means you and your spouse, and only one person from the family can benefit." },
  { q: "Do I need the training certificate before I apply?", a: "You can apply first. But you must finish the entrepreneurship training before the bank releases the loan. It is one week for a service unit and two weeks for manufacturing." },
  { q: "Can I add the price of land to the project?", a: "No. Land is never part of the project cost. A ready shed can be included up to a limit, so ask the DIC which limit applies to your project." },
  { q: "My application was rejected. Can I apply again?", a: "Yes. The portal’s FAQ says that you can send a new application after you correct the points in the rejection. Ask the DIC to explain the reason first." },
];

export default function Page() {
  return (
    <ToolPage
      slug={slug}
      title="CMEGP Loan Calculator: Subsidy and EMI"
      description={description}
      intro="Planning a new unit in Maharashtra? Enter the project cost, the place and your category. You will see your own share, the bank loan, the subsidy and the EMI."
      calculator={<Cmegp />}
      faqs={faqs}
      faqIntro="What people ask before they fill in the form for the Chief Minister’s Employment Generation Programme."
      checked={CMEGP_CHECKED}
      sources={[
        { label: "Government resolution of 21 May 2025 (PDF, in Marathi)", href: "https://maha-cmegp.gov.in/resources/application-doc/GR2025.pdf" },
        { label: "CMEGP portal: frequently asked questions", href: "https://maha-cmegp.gov.in/faq" },
        { label: "CMEGP procedural guidelines (PDF, some limits are older)", href: "https://maha-cmegp.gov.in/resources/application-doc/Guidelines.pdf" },
        { label: "CMEGP portal: online application", href: "https://maha-cmegp.gov.in" },
      ]}
      cta={{ lead: "Before you ask the bank,", title: "know your numbers.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "See Business Canvas", href: "/courses/business-canvas" } }}
    >
      <h2>How to read the answer</h2>
      <p>The big number is the subsidy. It is not cash in your hand. The bank puts it in a deposit for three years, and it lowers your loan only after that.</p>
      <p><strong>Your own share</strong> is the money you must bring. Keep it ready in your bank account before you apply. On top of it, keep money for the things that a scheme does not cover, such as a rent deposit, your living costs and the months before the first sale.</p>
      <p><strong>The EMI on the full loan</strong> is the careful number. Use it when you ask yourself if the business can pay. If the bank counts only your part of the loan, you will see the lower EMI. The guidelines say that no interest is charged on the subsidy part, but they do not say how to set the EMI. So ask the branch manager, because the difference is large.</p>
      <p><strong>If you see a warning</strong>, read it before you change anything. It usually means that a part of your cost will not earn any subsidy, or that you have put too much working capital in the project.</p>

      <h2>CMEGP subsidy rates and limits</h2>
      <p>These come from the Maharashtra government’s resolution of 21 May 2025. It applies from 1 April 2025.</p>
      <Table
        caption="Subsidy as a share of the cost that counts, with the highest amount"
        head={["Applicant and unit", "Own share", "Urban", "Rural"]}
        rows={[
          ["General, manufacturing", "10%", "15%, up to ₹7.5 lakh", "25%, up to ₹12.5 lakh"],
          ["General, service or agri-allied", "10%", "15%, up to ₹3 lakh", "25%, up to ₹5 lakh"],
          ["Special, manufacturing", "5%", "25%, up to ₹12.5 lakh", "35%, up to ₹17.5 lakh"],
          ["Special, service or agri-allied", "5%", "25%, up to ₹5 lakh", "35%, up to ₹7 lakh"],
        ]}
      />
      <p>The special category includes SC, ST, OBC, VJNT, women, minorities, ex-servicemen and differently abled people. You will need a valid certificate for it.</p>
      <h3>Why other websites show different limits</h3>
      <p>We found two common errors. Some pages still show the old project limit of ₹50 lakh for manufacturing and ₹10 lakh or ₹20 lakh for service. Others have the two subsidy limits swapped, with ₹17.5 lakh for service and ₹7 lakh for manufacturing.</p>
      <p>You can check it yourself. The official FAQ says that ₹50 lakh counts for manufacturing, and 35% of ₹50 lakh is ₹17.5 lakh. For service, ₹20 lakh counts, and 35% of that is ₹7 lakh. Even the guidelines file on the portal still has some older numbers, so use the 2025 resolution when two pages disagree.</p>

      <h2>A worked example</h2>
      <p>This is a sample with a made-up person. Sunita wants to start a masala unit in a village in Satara district. The project costs ₹10 lakh. Of this, ₹2.5 lakh is working capital. As a woman, she is in the special category.</p>
      <ul>
        <li>Her own share is 5%, which is ₹50,000.</li>
        <li>The bank gives a loan of ₹9,50,000.</li>
        <li>The subsidy is 35%, which is ₹3,50,000. It waits in the bank for three years.</li>
        <li>At a sample rate of 11% for seven years, the EMI on the full loan is about ₹16,266.</li>
        <li>After three years of EMIs, and once the subsidy is taken off, about ₹1,43,259 of the loan is left.</li>
        <li>If the bank counts only her part of the loan, ₹6,00,000, the EMI is about ₹10,273.</li>
      </ul>
      <p>Now see what changes for a man from the general category who starts the same unit in Pune city. His own share is ₹1,00,000. His subsidy is 15%, only ₹1,50,000. The EMI on the full loan is about ₹15,410, but ₹3,87,910 is still left after three years.</p>
      <p>So the subsidy can decide how heavy the loan feels, but it cannot make a weak business work. Sunita still has to earn ₹16,266 every month after all her costs. If one kilo of masala leaves her ₹80, that is about 204 kilos a month only for the bank.</p>
      <h3>When the project is larger</h3>
      <p>Take a service unit in a city that costs ₹30 lakh, with a general category owner. The rate is 15%, but it applies only to the first ₹20 lakh. The subsidy is ₹3 lakh, not ₹4.5 lakh. For the extra ₹10 lakh there is no help at all. In such a case, ask yourself if you can begin with the smaller version first.</p>

      <h2>Who can apply</h2>
      <ul>
        <li>You are 18 or older and live in Maharashtra. If you were born outside the state, you need a domicile certificate.</li>
        <li>The unit is new, and you have not taken PMEGP or another government subsidy for it.</li>
        <li>You have passed class 8, if a manufacturing project costs more than ₹10 lakh or a service project more than ₹5 lakh.</li>
        <li>Nobody else in your family has used the scheme. Family means you and your spouse.</li>
        <li>You can apply as a proprietor, a partnership firm or a registered self-help group.</li>
      </ul>
      <p>There is no income limit.</p>

      <h2>The papers to keep ready</h2>
      <ol>
        <li>Passport size photo</li>
        <li>Aadhaar card</li>
        <li>Birth certificate, school leaving certificate or domicile certificate</li>
        <li>Proof of education</li>
        <li>The undertaking form, which you can download from the portal</li>
        <li>Project report</li>
        <li>Caste or other special category certificate, if you apply in that category</li>
        <li>Training certificate, if you already have one</li>
      </ol>
      <p>Scan them as PDF files. The portal accepts up to 300 KB for a file, and up to 1 MB for the project report and the undertaking. Give each file a simple name such as Aadhaar.pdf, because special characters can make the upload fail.</p>

      <h2>How to apply, step by step</h2>
      <ol>
        <li>Go to <a href="https://maha-cmegp.gov.in" target="_blank" rel="noopener noreferrer">maha-cmegp.gov.in</a> and register as a new applicant. Paper forms are not accepted.</li>
        <li>Fill in the form, choose your bank branch and upload the papers. Save the application ID.</li>
        <li>The District Industries Centre (DIC) or the Khadi Board office checks the form. A district committee then approves the list and sends it to the bank.</li>
        <li>The bank studies your project and decides on the loan. The guidelines give it up to 90 days.</li>
        <li>You finish the training and deposit your own share.</li>
        <li>The bank releases the first part of the loan and claims the subsidy for you.</li>
        <li>Officers visit the unit after two years. After three years, the subsidy is adjusted against the loan.</li>
      </ol>
      <p>For problems with the portal, call 022-22023912 or write to cmegphelpdesk@gmail.com. For everything else, the DIC office of your district is the right place.</p>

      <h2>What the bank will ask you</h2>
      <p>The committee can approve you, but the bank decides. The manager wants to know if the loan will come back. Be ready for these questions:</p>
      <ul>
        <li>Who will buy from you, and how much will each of them take in a month?</li>
        <li>What does one unit cost to make, and at what price will you sell it?</li>
        <li>Have you worked in this trade before?</li>
        <li>Do you have old loans or missed payments?</li>
        <li>How will you pay the EMI if sales are half of what you expect?</li>
      </ul>
      <p>Written orders, even small ones, help more than a thick report. If you cannot name ten buyers, find them before you apply. Our page on <Link href="/topics/startup">starting a business</Link> explains how to test the demand with little money.</p>

      <h2>Mistakes that cost time and money</h2>
      <ul>
        <li><strong>Making the project look bigger to get more subsidy.</strong> The bank can send such a file back to the committee.</li>
        <li><strong>Buying the machine before the loan is approved.</strong> Ask the bank in writing first.</li>
        <li><strong>Taking money from two banks for one project.</strong> A project with two lenders cannot get the subsidy.</li>
        <li><strong>Forgetting the working capital.</strong> A unit with good machines and no money for raw material cannot fill its first order.</li>
        <li><strong>Trusting an agent who promises approval.</strong> Nobody can promise it. Keep your login and OTP to yourself.</li>
        <li><strong>Closing the unit before three years.</strong> The subsidy is adjusted only after the unit is checked, so you could lose it.</li>
      </ul>

      <h2>CMEGP or PMEGP?</h2>
      <p>Both give the same percentages. CMEGP is run by the state, so the DIC in your district knows its current target. PMEGP is run by the central government, and its position this year is not simple. We explain it in <Link href="/blogs/pmegp-loan-2026-27-open-or-closed">is the PMEGP loan open or closed</Link>. You can also compare the numbers in the <Link href="/tools/pmegp-subsidy-calculator">PMEGP calculator</Link>. You can take only one of them.</p>
      <p><strong>Please note:</strong> this is an estimate for your planning. The DIC and the bank decide the cost they accept, the loan and the final subsidy. Rules can change, so confirm them before you spend any money.</p>
    </ToolPage>
  );
}
