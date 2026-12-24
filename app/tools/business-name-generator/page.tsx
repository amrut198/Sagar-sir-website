import Link from "@/components/shared/SiteLink";
import BusinessNameTool from "@/components/tools/calculators/BusinessName";
import { Table } from "@/components/tools/Prose";
import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import { FEELINGS, TRADES, allNames } from "@/lib/tools/names";

const slug = "business-name-generator";
const description = "Marathi business names and shop names with meaning for 18 trades, from kirana to coaching. Add your family name, save a shortlist and check it. Free.";
export const metadata = toolMetadata(slug, "Marathi Business Name Generator: Names With Meaning", description);

const samples = TRADES.map((t, i) => {
  const picks = [0, 1, 2].map((n) => allNames({ trade: t.id, feeling: FEELINGS[(i + n * 2) % FEELINGS.length].id, own: "", place: "" })[n]);
  return [t.en, picks.map((p) => p.rom).join(", "), picks[0].en];
});

const faqs = [
  { q: "Are these business names free to use?", a: "They are ideas. We do not check whether somebody already uses a name or has registered it. Search the trademark register, the company register and your own market before you print anything." },
  { q: "Do I need a Marathi name for my shop in Maharashtra?", a: "You can choose a name in any language. The board is a different matter. Shops in Maharashtra must show the name in Marathi, in Devanagari letters, and those letters cannot be smaller than the other script on the board." },
  { q: "Can I use my surname?", a: "Yes, many old and trusted shops do. A surname is easy to remember and tells people who is responsible. It is harder to protect as a trademark, because other families with the same surname also want to use it." },
  { q: "Can I use the name of a god or goddess?", a: "Many shops in Maharashtra do. But such names are very common, so customers may mix you up with another shop. The trademark office may also ask you to add something that makes the name yours." },
  { q: "Does Shop Act or Udyam registration protect my name?", a: "No. They record your business, but they do not stop another person from using the same name. A trademark gives that protection, for the class of goods or services in which you register it." },
  { q: "How many names should I shortlist?", a: "Keep five. Some will fail the online checks, and one or two will sound wrong when you say them on the phone. You need at least two left at the end." },
  { q: "Can I change the name later?", a: "Yes, but it costs time and money: the board, bills, registrations, bank account and Google listing all need the new name. A week of thinking now is cheaper." },
  { q: "Are the names made by AI?", a: "No. The words and their meanings are a list written by hand. The tool joins them with endings that suit your trade, so you get real Marathi words." },
];

export default function Page() {
  return (
    <ToolPage
      slug={slug}
      title="Marathi Business Name Generator"
      description={description}
      intro="Choose your trade and the feeling you want. You get names made from real Marathi words, with the spelling for your board and the meaning of each word."
      calculator={<BusinessNameTool lang="en" />}
      faqs={faqs}
      faqIntro="What people ask us before they put a name on the board."
      checked="23 December 2026"
      sources={[
        { label: "IP India: trademark public search", href: "https://tmrsearch.ipindia.gov.in/tmrpublicsearch" },
        { label: "Ministry of Corporate Affairs", href: "https://www.mca.gov.in" },
        { label: "IncorpX: steps for the company name check on the MCA portal", href: "https://www.incorpx.io/guide/how-to-check-company-name-availability-mca" },
        { label: "Free Press Journal: the Marathi signboard rule in Mumbai", href: "https://www.freepressjournal.in/mumbai/mumbai-bmc-reports-high-compliance-with-marathi-signboard-rule-less-than-5-violations-detected" },
        { label: "factoHR: Maharashtra Shops and Establishments Act, section 36A", href: "https://factohr.com/maharashtra-shops-and-establishments-act/" },
      ]}
      cta={{ lead: "The name is ready.", title: "Now plan the business.", primary: { label: "See Business Canvas", href: "/courses/business-canvas" }, secondary: { label: "Read about starting up", href: "/topics/startup" } }}
    >
      <h2>How to use the names</h2>
      <p>Start with your trade. The endings change with it, so a dairy gets endings such as “Dugdhalay” and a coaching class gets “Classes” or “Academy”. Then choose a feeling. Tap “Show more names” until you have seen the full list for that feeling, and change the feeling to see a new list.</p>
      <p>Tap the star when a name stops you. Do not judge it yet. Fill the shortlist with ten names, leave it for a day, and then cut it to five. Copy the list before you close the page, because we do not store it.</p>
      <p>If you type your family name, those names come first. Type it in Marathi letters if you want to see how it will look on a Marathi board. Type it in English letters if you want the spelling for your bill book and your website.</p>

      <h2>How to choose a name that works for years</h2>
      <h3>Think about who will say it</h3>
      <p>Your customer will say the name far more often than you will. She tells an auto driver where to stop. She tells her sister on the phone where she bought the saree. If the name is hard to say, she will say “that shop near the temple” instead, and the name has done nothing for you.</p>
      <h3>Let it say what you do, at least in the beginning</h3>
      <p>A person who passes your board for the first time has two seconds. “Mogra” alone could be a perfume, a hotel or a salon. “Mogra Beauty Parlour” leaves no question. Large companies can use a single word because they spend money for years to explain it. A new shop gets that help free from the second word.</p>
      <h3>Leave space to grow</h3>
      <p>“Wakad Cake Corner” is clear today. It becomes a problem when you open in Baner, or when you begin to sell breakfast. Use the area name as a second line on the board if you can. It is easy to change that line later.</p>
      <h3>Choose a meaning you can explain in one line</h3>
      <p>People ask, “Why this name?” A good answer makes them remember it. “Bakul is a flower that stays fragrant even when it is dry” is a small story that a customer will repeat. If you need three sentences to explain a name, take another one.</p>
      <h3>Match the price on your menu</h3>
      <p>A name also tells people what to expect. “Khanaval” suggests a full plate at a fair price. “Dining” suggests a longer meal and a bigger bill. Neither is better. But if the name says one thing and the bill says another, people feel cheated.</p>

      <h2>Sample names for 18 trades</h2>
      <p>The table shows three names for each trade, taken from the generator with different feelings.</p>
      <Table caption="The last column explains the first name in the row" head={["Trade", "Names", "Meaning"]} rows={samples} />

      <h2>The phone test</h2>
      <p>This test takes ten minutes and saves many people from a bad board. Do it for each of your five names.</p>
      <ol>
        <li><strong>Call a friend</strong> and say, “Hello, I am speaking from” and the name. Did it feel natural, or did you slow down?</li>
        <li><strong>Ask your friend to repeat it.</strong> If they ask “what?”, note it down.</li>
        <li><strong>Ask them to type it</strong> and send it to you on WhatsApp. If three friends spell it in three ways, people will not find you on Google.</li>
        <li><strong>Call again after two days</strong> and ask, “What was the name I told you?” The name that they remember without help is worth a lot.</li>
        <li><strong>Say it fast three times.</strong> Some words turn into something funny when you say them quickly. It is better to find this at home.</li>
      </ol>
      <p>Include one older person and one teenager. They notice different things. If you will have customers who speak Hindi or English, ask one of them too.</p>

      <h2>Check the name before you spend money</h2>
      <p>Do these five checks for each name that passed the phone test. Together they take about an hour.</p>
      <ol>
        <li><strong>Your own market.</strong> Walk the main road and the next two areas. Search the name on Google Maps with your city. A similar name in the same trade nearby will send your customers, and your complaints, to the wrong door.</li>
        <li><strong>The trademark register.</strong> Use the <a href="https://tmrsearch.ipindia.gov.in/tmrpublicsearch" target="_blank" rel="noopener noreferrer">IP India public search</a>. Search the exact word, and then words that sound like it. Look in the class of your goods or services. The site may ask for a mobile or email code.</li>
        <li><strong>The company register.</strong> On <a href="https://www.mca.gov.in" target="_blank" rel="noopener noreferrer">mca.gov.in</a>, look for the service that checks a company or LLP name. This matters most if you plan to register a private limited company or an LLP. A clear result is a good sign, but the registrar still decides when you apply.</li>
        <li><strong>The web address.</strong> See if the .in or .com address is free. If only a long version with extra words is left, think about how you will say it on the phone.</li>
        <li><strong>Instagram and Facebook.</strong> Search the name with your trade. An account with the same name and bad reviews can hurt you, even in another state.</li>
      </ol>
      <p>A company name approval and a trademark are two different things. One register does not check the other. If you plan to spend a good amount on the brand, ask a trademark lawyer or agent to search as well.</p>

      <h2>The Marathi board rule in Maharashtra</h2>
      <p>Shops and establishments in Maharashtra must show their name in Marathi, written in Devanagari. You may add English or another script to the same board. But the Marathi letters cannot be smaller than the others. After the 2022 change, the rule also covers small shops with few workers.</p>
      <p>Newspapers have reported fines of ₹2,000 for each worker in Mumbai, with more for every day that the board stays wrong. Ask your municipal office or your Shop Act consultant about the exact rule for your town.</p>
      <p>So decide the Marathi spelling before you order the board. The generator shows both forms for this reason. Read the Marathi line aloud with somebody who writes Marathi well, because a wrong vowel on a large board is an expensive mistake. Check the painter’s drawing too, before the letters are cut.</p>

      <h2>Mistakes we see often</h2>
      <ul>
        <li><strong>Copying a famous name with one letter changed.</strong> It looks clever for a month. Then a notice comes, or customers think that you are a fake.</li>
        <li><strong>Joining the first letters of the children’s names.</strong> It is lovely for the family. But a word like “Snehvitan” tells a stranger nothing and is hard to spell.</li>
        <li><strong>Choosing only by numerology.</strong> If it matters to your family, use it to decide between two good names. Do not add extra letters that make people spell it wrong.</li>
        <li><strong>Asking twenty people at once.</strong> You will get twenty new ideas. Ask five people, and ask only the questions in the phone test.</li>
        <li><strong>Printing before checking.</strong> Boards, bags, bill books and visiting cards add up quickly. Wait for one week after the final decision.</li>
      </ul>

      <h2>A small example</h2>
      <p>This is a made-up story. Meenal makes cakes at home in Kothrud and wants a real name before Diwali. She first likes “Meenal’s Cakes”. But her sister helps her, and one day a helper may run the kitchen, so she looks for a name that does not depend on one person.</p>
      <p>She chooses “Bakery and cakes” and “Family warmth”. She saves seven names. On the phone, her aunt cannot repeat two of them. A bakery in the next area already uses the third. Four are left. She checks them on the trademark register, and one is taken in her class.</p>
      <p>Three names pass. She writes each one on a plain cake box and puts the photos in her family group, with one question: “Which box would you order from?” The answer comes in an hour. She spends ₹0 until that moment, and the first thing she orders is a small rubber stamp and not a board.</p>

      <h2>After you have decided</h2>
      <p>Use exactly the same spelling everywhere: the board, the bill, the bank account, Udyam, the Shop Act papers and Google. A small difference, such as “Laxmi” on one paper and “Lakshmi” on another, can hold up a loan or a payment gateway.</p>
      <p>Then make your Google Business Profile on the same day the board goes up. If you sell food, find out which licence you need with our <Link href="/tools/fssai-fee-calculator">FSSAI licence and fee finder</Link>. And if you are still working out who will buy from you, read our page on <Link href="/topics/startup">starting a business</Link> first. A good name helps a good business. It cannot save one that nobody needs.</p>
    </ToolPage>
  );
}
