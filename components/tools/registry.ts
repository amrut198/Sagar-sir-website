export type Lang = "en" | "mr";
export const toolPath = (slug: string, lang: Lang = "en") => (lang === "mr" ? `/mr/tools/${slug}` : `/tools/${slug}`);

export type ToolGroup = "due" | "schemes" | "open" | "profit";
export type Tool = {
  slug: string;
  name: string;
  /** One line for lists: what you get. */
  short: string;
  group: ToolGroup;
  /** Extra words people type in the search box on /tools. */
  words: string;
  /** Course ids from the home data; the first one is shown large. */
  courses: string[];
  related: string[];
  /** Set when the tool also has its own Marathi address under /mr/tools. */
  mr?: { name: string; short: string };
};

export const groups: { id: ToolGroup; title: string; line: string; photo: string; alt: string }[] = [
  { id: "due", title: "Money That Is Late", line: "Work out the interest on a late bill, a late tax or money lent to somebody you know.", photo: "/images/msme/bills.webp", alt: "A calculator and pencils on graph paper" },
  { id: "schemes", title: "Loans With a Subsidy", line: "See your own share, the bank’s share and the subsidy before you fill in the form.", photo: "/images/msme/welding.webp", alt: "A welder at work" },
  { id: "open", title: "Before You Open", line: "Choose a name, and find out which food licence you need and what it costs.", photo: "/images/women/spice-box.webp", alt: "A box of spices" },
  { id: "profit", title: "What You Really Keep", line: "Put in your sales and costs, and see what is left at the end of the month.", photo: "/images/msme/racks.webp", alt: "Cartons on warehouse racks" },
];

export const tools: Tool[] = [
  { slug: "msme-interest-calculator", name: "MSME Late Payment Interest Calculator", short: "Interest on an unpaid bill, month by month, at three times the RBI bank rate.", group: "due", words: "samadhaan delayed payment 45 days buyer not paying udyam odr", courses: ["business-1", "ultimate-bundle", "sales-marketing"], related: ["professional-tax-calculator-maharashtra", "interest-calculator", "shop-profit-calculator"] },
  { slug: "professional-tax-calculator-maharashtra", name: "Maharashtra Professional Tax Late Payment Calculator", short: "Interest and late fee on PTRC and PTEC, with the due dates.", group: "due", words: "ptrc ptec profession tax penalty late fee interest", courses: ["business-1", "ultimate-bundle", "business-canvas"], related: ["msme-interest-calculator", "interest-calculator", "shop-profit-calculator"] },
  { slug: "interest-calculator", name: "Interest Calculator in Marathi", short: "Date-to-date interest at a monthly rate per ₹100, simple or compound.", group: "due", words: "vyaj byaj shekda 2 rupees interest monthly date to date", courses: ["business-1", "business-canvas", "ultimate-bundle"], related: ["msme-interest-calculator", "cmegp-subsidy-calculator", "shop-profit-calculator"], mr: { name: "व्याज कॅल्क्युलेटर", short: "शेकडा दराने, तारीख ते तारीख व्याज काढा." } },
  { slug: "cmegp-subsidy-calculator", name: "CMEGP Subsidy and Loan Calculator", short: "Your share, bank loan, subsidy and EMI under Maharashtra’s scheme.", group: "schemes", words: "cmegp maharashtra dic loan emi margin money", courses: ["business-canvas", "business-1", "ultimate-bundle"], related: ["pmegp-subsidy-calculator", "fssai-fee-calculator", "business-name-generator"] },
  { slug: "pmegp-subsidy-calculator", name: "PMEGP Subsidy and Loan Calculator", short: "Subsidy, own share and EMI under the central scheme.", group: "schemes", words: "pmegp kvic loan emi margin money central", courses: ["business-canvas", "business-1", "ultimate-bundle"], related: ["cmegp-subsidy-calculator", "fssai-fee-calculator", "business-name-generator"] },
  { slug: "business-name-generator", name: "Marathi Business Name Generator", short: "Shop and company names for your trade, with their meaning.", group: "open", words: "shop name dukan company brand name ideas marathi", courses: ["business-canvas", "business-1", "sales-marketing"], related: ["fssai-fee-calculator", "cmegp-subsidy-calculator", "shop-profit-calculator"], mr: { name: "मराठी व्यवसाय नाव जनरेटर", short: "तुमच्या व्यवसायासाठी अर्थासह नावे मिळवा." } },
  { slug: "fssai-fee-calculator", name: "FSSAI Licence and Fee Finder", short: "Which food licence you need, the yearly fee and the documents.", group: "open", words: "fssai registration food licence tiffin restaurant cloud kitchen fee", courses: ["business-1", "business-canvas", "ultimate-bundle"], related: ["business-name-generator", "cmegp-subsidy-calculator", "shop-profit-calculator"] },
  { slug: "shop-profit-calculator", name: "Kirana and Shop Profit Calculator", short: "Monthly profit, average margin and the sale you need every day.", group: "profit", words: "kirana grocery retail margin break even profit margin", courses: ["business-1", "sales-marketing", "ultimate-bundle"], related: ["meesho-profit-calculator", "msme-interest-calculator", "goat-dairy-profit-calculator"] },
  { slug: "goat-dairy-profit-calculator", name: "Goat and Dairy Farm Profit Calculator", short: "Yearly or monthly profit, a bad-month test and the livestock subsidy.", group: "profit", words: "goat farming dairy cow buffalo milk pashudhan sheli palan project cost", courses: ["business-1", "business-canvas", "ultimate-bundle"], related: ["cmegp-subsidy-calculator", "shop-profit-calculator", "interest-calculator"] },
  { slug: "meesho-profit-calculator", name: "Meesho Profit Calculator", short: "Profit per order after returns, GST and packing, and your lowest safe price.", group: "profit", words: "meesho seller price returns rto online selling", courses: ["sales-marketing", "business-1", "ultimate-bundle"], related: ["shop-profit-calculator", "business-name-generator", "msme-interest-calculator"] },
];

export const toolBySlug = (slug: string) => {
  const tool = tools.find((t) => t.slug === slug);
  if (!tool) throw new Error(`Unknown tool: ${slug}`);
  return tool;
};
