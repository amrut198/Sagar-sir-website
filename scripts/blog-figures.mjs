// What the pictures inside the articles show. Kinds: steps, bars, two, digits, chat, photo.
const G = "#d9b46a", C = "#e5132b", M = "#3a3a44";

export const figures = {
  "pashudhan-udyojakta-yojana-maharashtra-apply-online": [
    ["timeline-1", "steps", { title: "Money goes out first", items: [["You pay", "Build the shed, buy equipment"], ["Government pays", "First half of the subsidy", 1], ["You pay", "Buy the animals"], ["Government pays", "Second half of the subsidy", 1]] }],
    ["chart-2", "bars", { title: "5 cows: who pays in the end", max: 1135180, rows: [["General: your share", 567590, "₹5,67,590", C], ["General: subsidy", 567590, "₹5,67,590", G], ["SC/ST: your share", 283795, "₹2,83,795", C], ["SC/ST: subsidy", 851385, "₹8,51,385", G]] }],
    ["chart-3", "bars", { title: "One month, with sample numbers", max: 41000, rows: [["Milk money", 41000, "₹41,000", G], ["Feed", 24000, "₹24,000", C], ["Other costs", 7000, "₹7,000", C], ["Left before EMI", 10000, "₹10,000", "#f4f1ec"]] }],
  ],
  "msme-late-payment-new-law-2026-recover-money": [
    ["timeline-1", "steps", { title: "How many days does the buyer have?", items: [["Day 0", "Goods accepted"], ["Day 15", "Limit without a written agreement"], ["Day 45", "Limit with a written agreement", 1], ["After that", "Interest runs. You can file a case", 1]] }],
    ["table-2", "two", { title: "The 2026 law, on 23 December", a: ["Started", "Free digital registration", "TReDS for central companies", "Fines for hiding dues", "New Facilitation Councils"], b: ["Not started yet", "Mediation in 90 days", "Arbitration step in 30 days", "Recovery like land tax", "Half the award in 6 months"] }],
    ["photo-3", "photo", { src: "msme/calculator", pos: "50% 50%" }],
  ],
  "new-rules-1-january-2027-small-business": [
    ["diagram-1", "digits", { title: "E-way bill number", from: 12, to: 14, note: "Software and Excel sheets made for 12 digits may cut off the last two." }],
    ["timeline-2", "steps", { title: "A fraud on Friday: five days to report", items: [["Friday", "Money is stolen"], ["Saturday", "Call 1930", 1], ["Monday", "Tell the bank in writing", 1], ["Wednesday", "The fifth day ends"]] }],
    ["photo-3", "photo", { src: "msme/reports", pos: "50% 55%" }],
  ],
  "pmegp-loan-2026-27-open-or-closed": [
    ["timeline-1", "steps", { title: "PMEGP in 2026", items: [["31 March", "The old approval ends"], ["28 October", "₹1,000 crore released", 1], ["27 November", "Form reported as blocked"], ["8 December", "Form reported as working", 1]] }],
    ["chart-2", "bars", { title: "₹10 lakh project, 35% subsidy", max: 1000000, rows: [["Her own money", 50000, "₹50,000", "#f4f1ec"], ["Bank finance", 950000, "₹9,50,000", C], ["Subsidy, kept 3 years", 350000, "₹3,50,000", G]] }],
    ["photo-3", "photo", { src: "msme/workshop", pos: "50% 50%" }],
  ],
  "ecommerce-rules-january-2027-small-online-sellers": [
    ["chart-1", "bars", { title: "The real discount on one kurti", max: 999, rows: [["1 to 10 January", 799, "₹799", M], ["11 to 18 January", 649, "₹649, the lowest", G], ["19 to 25 January", 999, "₹999", M], ["26 January sale", 599, "₹599", C]] }],
    ["table-2", "two", { title: "Whose job is it?", a: ["You, the seller", "True prices", "GSTIN or Udyam number", "A number that is answered", "Acknowledge complaints in 48 hours"], b: ["The platform", "Mark paid listings", "Explain the ranking", "Yearly dark pattern check", "Join the consumer helpline"] }],
    ["photo-3", "photo", { src: "msme/racks", pos: "55% 50%" }],
  ],
  "whatsapp-business-ai-india-setup-small-shop": [
    ["diagram-1", "steps", { title: "One evening of work", items: [["1", "Correct the catalogue"], ["2", "Write eight lines of rules"], ["3", "Tools, then Your Business AI", 1], ["4", "Send 30 test messages"]] }],
    ["chat-2", "chat", { ask: "Photo cake for tomorrow, 3 kg. Possible?", bad: "Yes! We will deliver tomorrow.", good: "Photo cakes above 2 kg need Snehal to confirm. She will call you in the morning." }],
    ["photo-3", "photo", { src: "women/slice", pos: "50% 45%" }],
  ],
};
