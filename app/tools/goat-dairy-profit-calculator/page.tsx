import Link from "@/components/shared/SiteLink";
import Livestock from "@/components/tools/calculators/Livestock";
import { Table } from "@/components/tools/Prose";
import ToolPage, { toolMetadata } from "@/components/tools/ToolPage";
import { rupees } from "@/lib/tools/core";
import { SCHEME } from "@/lib/tools/livestock";

const slug = "goat-dairy-profit-calculator";
const description = "Work out goat farming project cost and profit in Maharashtra, or the monthly profit of a dairy farm. See feed, EMI, subsidy and what happens in a bad year.";
export const metadata = toolMetadata(slug, "Goat Farming Project Cost and Dairy Profit Calculator", description);

const faqs = [
  { q: "What is the goat farming project cost for 50 goats in Maharashtra?", a: "The state livestock scheme fixes the cost of a unit of 50 females and 5 males at ₹11,38,554. Your real cost depends on the shed, the breed and the prices in your taluka, so collect local quotations before you decide." },
  { q: "How much profit does a dairy farm with 5 cows make?", a: "It depends on the milk price, the feed bill and how many animals are in milk. In our sample, 4 of 5 cows give 9 litres each at ₹42, and about ₹8,200 is left each month after the EMI. At ₹37 a litre, only about ₹2,800 is left." },
  { q: "How many kids does a goat have in a year?", a: "It changes with the breed, the feed and the care. Many births are single, some are twins. Ask three farmers near you for their average over a full year, and count only the kids that lived until sale." },
  { q: "Is goat farming or dairy better for a beginner?", a: "Dairy brings money every few days but needs work twice a day without a holiday. Goats need less daily work and less water, but you earn only when you sell. Choose by your water, your time and the buyer you already have." },
  { q: "What subsidy can I get for goats or cows?", a: "Maharashtra’s livestock scheme pays 50% to general applicants and 75% to SC and ST applicants, for fixed units: 5 cows or buffaloes, or 50 female goats and 5 males. Selection is by a random draw, so do not count the money before your name is there." },
  { q: "Does the subsidy come before I buy the animals?", a: "Only a part of it. It comes in two halves: the first after the shed and equipment are ready, the second after the animals arrive. You need your own cash or a bank loan until then." },
  { q: "Should I count my own fodder and family labour as a cost?", a: "Yes. Your fodder could be sold, and your family could earn a wage elsewhere. If the farm makes a profit only when both are free, it is paying you less than you think." },
  { q: "Why is the first year of goat farming weak?", a: "You feed the herd from the first day, but the first kids must be born and grow before you can sell them. Keep money aside for that whole period, including the EMI." },
];

export default function Page() {
  return (
    <ToolPage
      slug={slug}
      title="Goat Farming Project Cost and Dairy Profit Calculator"
      description={description}
      intro="Planning a goat shed or a few cows? Enter your animals, prices and feed costs. You will see what is left after the EMI, the lowest price you can live with, and what a bad year would do."
      calculator={<Livestock />}
      faqs={faqs}
      faqIntro="What people ask before they put money into goats or cows."
      checked={SCHEME.checked}
      sources={[
        { label: "Mahasamvad, Government of Maharashtra: launch of the livestock scheme", href: "https://mahasamvad.in/223167/" },
        { label: "Katyayani Organics: unit costs and rules, based on the government resolutions", href: "https://www.katyayaniorganics.com/blog/mukhyamantri-gramin-pashudhan-udyojakta-yojana-maharashtra" },
        { label: "Dairy Industry Expo: Maharashtra milk prices and fodder shortage, 2026", href: "https://west.dairyindustryexpo.com/maharashtra-drought-threatens-dairy-production-and-milk-prices/" },
        { label: "Farmer.in: goat breeds, litter size and weights", href: "https://farmer.in/goat-farming/breeds/" },
        { label: "MahaDBT 2.0 portal", href: "https://mahadbt2.maharashtra.gov.in" },
      ]}
      cta={{ lead: "Count before you build.", title: "Plan the business first.", primary: { label: "Start Business 1.0 for ₹999", href: "/courses/business-1.0" }, secondary: { label: "Read about business finance", href: "/topics/finance" } }}
    >
      <h2>How to read the answer</h2>
      <p>The big number is what stays with you after feed, labour, other costs and the bank’s EMI. For cows it is a month. For goats it is a year, because the money comes only a few times, when you sell.</p>
      <p><strong>Look at the bad month or bad year next.</strong> We take 10% off the price and 20% off the quantity, and leave the costs as they are. If that line shows a loss, you need savings that can carry you through it. If it shows a large loss, make the first version smaller or take less loan.</p>
      <p><strong>Then look at the break-even price.</strong> It is the lowest rate at which you cover everything. Compare it with the worst rate of last year, which a local dairy or trader can tell you. If the worst rate was below your break-even price, you will have months in which you work for nothing.</p>
      <p><strong>Last, look at your own money.</strong> The tool shows what you must have in hand before you start, and how long the farm needs to earn it back.</p>
      <p>The numbers you see at first are samples. They are not a promise and not the rates in your village. Change every one of them.</p>

      <h2>Goat farming project cost in Maharashtra</h2>
      <p>The state’s livestock scheme gives one useful reference. It fixes the project cost of a unit with 50 female goats or sheep and 5 males at <strong>{rupees(SCHEME.goats.cost)}</strong>. For 5 cows or buffaloes the figure is <strong>{rupees(SCHEME.dairy.cost)}</strong>. These are the government’s rates, checked on {SCHEME.checked}. If your shed or your animals cost more, you pay the difference.</p>
      <p>You do not have to start at that size without the scheme. Many people learn the work with ten females and one male. Whatever the size, fill in this table with real quotations before you enter the setup cost above.</p>
      <Table
        caption="Cost heads to collect before you start"
        head={["Cost", "What to ask", "Who can tell you"]}
        rows={[
          ["Shed", "Rate per square foot, floor type, roof, how many years it lasts", "A local mason and a farmer with a shed that is two years old"],
          ["Animals", "Price by breed, age and weight, and who pays for transport", "Two sellers and the weekly animal market"],
          ["Equipment", "Chaff cutter, feeders, water tank, milking cans", "The dealer in your taluka town"],
          ["Feed before the first income", "Cost per animal per day, for the months without sales", "A farmer with the same type of animals"],
          ["Vet and vaccination", "Yearly schedule and cost per animal", "The government veterinary dispensary, or call 1962"],
          ["Insurance", "Yearly premium and how a claim works", "The insurance company and the dispensary"],
          ["Water and electricity", "Tanker cost in April and May, new connection", "Your gram panchayat and neighbours"],
        ]}
      />
      <p>The line that people forget is feed before the first income. With goats it can be the largest one after the shed. The herd eats from the first day, and the first kids have to be born and grow before you can sell anything.</p>

      <h2>Example 1: a goat farm with 50 females</h2>
      <p>This is a made-up farm, with the numbers that the tool shows at the start. Santosh keeps 50 females and 5 males. Each female has 2 kids in a year on average, and 85 of 100 kids live until sale. He keeps 10 young females for the herd and sells 75 kids at 22 kg each, for ₹300 a kg.</p>
      <ul>
        <li>He receives ₹4,95,000 in the year.</li>
        <li>Feed costs ₹2,46,600. Labour, vet, insurance and other costs are ₹96,000.</li>
        <li>The profit before the EMI is ₹1,52,400.</li>
        <li>His loan of ₹4,00,000 at 11% for 5 years costs about ₹1,04,364 a year in EMI.</li>
        <li>About ₹48,000 is left, which is ₹4,003 a month.</li>
      </ul>
      <p>That is a small amount for a project of more than ₹11 lakh, and it shows how thin the margin can be. If the price falls to ₹250 a kg, he loses about ₹34,500 in the year. If only 70 of 100 kids survive, he loses about ₹36,600. So before he thinks about more goats, he has to work on two things: healthy kids, and a buyer who pays a fair rate.</p>
      <p>With the 50% subsidy his own share falls from ₹7,38,554 to ₹1,69,277. The yearly profit does not change by one rupee. The subsidy only makes it quicker to earn his own money back.</p>

      <h2>Example 2: a dairy with 5 cows</h2>
      <p>This one is made up as well. Lata has 5 cows, and 4 are in milk on a normal day. Each gives 9 litres, and the dairy pays ₹42. A trade report gave about that rate for Maharashtra cow milk in October 2026, up from about ₹36 to ₹37 in May. It is a reminder that a rate can move by several rupees within a few months.</p>
      <ul>
        <li>She sells 1,080 litres in 30 days and receives ₹45,360.</li>
        <li>Feed costs ₹23,100, a little more than half of the milk money.</li>
        <li>Labour and other costs are ₹7,500, so ₹14,760 is left before the EMI.</li>
        <li>Her setup cost ₹6,00,000. The EMI on a ₹3,00,000 loan is about ₹6,523 a month.</li>
        <li>About ₹8,237 is left for her.</li>
      </ul>
      <p>One litre costs her ₹28.33 to produce. With the EMI she needs ₹34.37 to cover everything. At ₹37 a litre she would keep about ₹2,837 a month. In the bad-month test she loses about ₹4,464, so she needs a reserve in the bank before the summer.</p>

      <h2>How the calculator works</h2>
      <p><strong>For cows and buffaloes:</strong> animals in milk × litres × price × 30 days is the income. Feed for milking and dry animals, labour and other costs come off. What is left pays the EMI.</p>
      <p><strong>For goats:</strong> females × kids × the share that survives gives the kids that grow up. The ones you keep are taken out, and the rest are sold by weight. Feed is counted for the adults for 12 months, and for every kid until the sale.</p>
      <p>The result is a normal running year. We leave out dung, calves, old animals that you sell, and the change in the value of the herd. They are real, but small or uncertain, and it is safer to treat them as extra. We also leave out animals that die, so think about that risk separately.</p>

      <h2>The two risks that change everything</h2>
      <h3>Disease</h3>
      <p>In a goat shed, an infection can take many animals in one week. In a dairy, one udder infection can stop the milk of your best cow. Vaccinate on the dates the vet gives you. Keep new animals away from the herd for some weeks. Note the vet’s number on the wall, and insure the animals from the first day. If one dies, tell the insurance company and the vet on the same day.</p>
      <h3>Price and feed</h3>
      <p>Milk rates are set by the dairy, and goat rates rise before festivals and fall after them. Feed often becomes expensive in the months when green fodder is short. In the second half of 2026, reports described a fodder shortage in many drought-hit talukas of Maharashtra. Store dry fodder when it is cheap, and grow some green fodder if you have water. Try the calculator once more with feed 25% higher.</p>

      <h2>Spend a day at a working farm first</h2>
      <p>Find a farm of the same type and size, not the biggest one in the district. Go early in the morning, help with the work, and ask these questions:</p>
      <ol>
        <li>How many animals did you lose last year, and in which month?</li>
        <li>What was your lowest selling rate, and who paid it?</li>
        <li>How much do you spend on feed in May?</li>
        <li>Who does the work when you are ill?</li>
        <li>What would you build differently today?</li>
      </ol>
      <p>Write the answers down the same evening, and put them into the calculator. A number from a farmer is worth more than one from an online video, and more than our samples.</p>

      <h2>Adding the government subsidy</h2>
      <p>Maharashtra’s livestock scheme pays 50% of the fixed unit cost to general applicants, and 75% to SC and ST applicants. The launch news says that women also get 75%, but the detailed rules we read do not, so ask your taluka animal husbandry office. The calculator adds the subsidy only when your numbers match the scheme: 5 cows or buffaloes, or 50 female goats and 5 males.</p>
      <Table
        caption={`Scheme units, checked on ${SCHEME.checked}`}
        head={["Unit", "Fixed cost", "50% subsidy", "75% subsidy"]}
        rows={[["5 cows or buffaloes", SCHEME.dairy.cost], ["50 female goats and 5 males", SCHEME.goats.cost]].map(([name, cost]) => [name, rupees(+cost), rupees(+cost / 2), rupees(+cost * 0.75)])}
      />
      <p>The money comes in two halves. The first half arrives after the shed and equipment are ready, and the second after the animals come. So you spend first, from your savings or a loan. Names are chosen by a random draw, and applications in this round are open only in some talukas. Our guide explains <Link href="/blogs/pashudhan-udyojakta-yojana-maharashtra-apply-online">who can apply and which papers you need</Link>.</p>

      <h2>Mistakes that turn a good shed into a loss</h2>
      <ul>
        <li><strong>Using the best cow as the average.</strong> Count dry days too. A cow does not give milk for the whole year.</li>
        <li><strong>Selling every kid at the festival price.</strong> Only a part of your kids will be ready on that date.</li>
        <li><strong>Building an expensive shed.</strong> Animals need a dry floor, air and shade. They do not pay more rent for a better roof.</li>
        <li><strong>Buying all the animals on one day.</strong> Start with a part of the herd, if your scheme or loan allows it, and learn on fewer animals.</li>
        <li><strong>Taking a loan for the full amount.</strong> The EMI comes even in a month without milk.</li>
        <li><strong>Keeping no register.</strong> Write feed, milk, births, deaths and sales every evening. After three months, replace every sample above with your own number.</li>
      </ul>
      <p>If the answer is still good after the bad-year test, and you have found the buyer, you have a plan worth showing to a bank. If it is not, you have saved yourself several lakh rupees with one evening of work. Our page on <Link href="/topics/finance">business finance</Link> explains cash, profit and break-even in more detail.</p>
      <p><strong>Please note:</strong> this is an estimate for planning. A vet, your bank and the taluka animal husbandry office should check the plan before you spend.</p>
    </ToolPage>
  );
}
