// §9.2 - 3 anonymized archetype studies ("Based on an actual solo founder.
// Details changed."). Each: stat band, 5 chapters, one pull-quote per
// chapter, a "Steal this part" box, and a link to /calculator.

export type Chapter = { heading: string; body: string; quote?: string };
export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  product: string;
  city: string;
  statBand: { value: string; label: string }[];
  heroStat: string;
  chapters: Chapter[];
  takeaways: string[];
  illustration: "cup" | "desk" | "bottle";
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "chai-cup",
    title: "The Chai Cup",
    category: "Food & Beverage",
    product: "Home-baked chai mix",
    city: "Mumbai",
    illustration: "cup",
    heroStat: "0 employees · ₹1.4L MRR",
    statBand: [
      { value: "0", label: "Employees" },
      { value: "₹1.4L", label: "MRR @ 9 months" },
      { value: "68%", label: "Gross margin" },
      { value: "4%", label: "Return rate" },
    ],
    chapters: [
      {
        heading: "The idea",
        body: "A one-person chai mix brand born from a grandmother's recipe that refused to stop being re-ordered. The founder never set out to build a company - they set out to stop running out of the batch their friends kept asking about.",
        quote: "If they keep asking for a second order, that's the signal.",
      },
      {
        heading: "The math",
        body: "Before packaging, the founder modelled the numbers: ₹290 AOV, 68% gross margin after a ₹40 packaging stack, ₹85 dispatch, and a blended CAC they kept under ₹120 by selling to an existing WhatsApp list. The calculator showed ₹30+ profit per order - green before a single box was printed.",
        quote: "Green on the calculator before you print a single box.",
      },
      {
        heading: "The build",
        body: "One supplier in a Mumbai food cluster, FSSAI paperwork filed in parallel, and a ₹15 foil pouch that solved the leak that had plagued the first hand-packed version. The packaging decision did more for returns than any ad.",
        quote: "The pouch cost ₹15 and cut returns from 19% to 4%.",
      },
      {
        heading: "The first 100",
        body: "The first 100 orders came from 20 beta testers and 80 repeat buyers on the list. No ads. The only growth lever was the unboxing moment: a thank-you card that invited the buyer to post one story of their morning chai.",
        quote: "The unboxing card did more marketing than any ad.",
      },
      {
        heading: "What I'd change",
        body: "Start the list on day one, not day 40. The 60 days before the soft launch were the cheapest customer acquisition this brand will ever get, and a third of that window was spent deciding on the pouch. Lock the packaging earlier; keep the list warm throughout.",
        quote: "The list is the asset. Everything else is inventory.",
      },
    ],
    takeaways: [
      "Solve the physical product's failure mode (leak, crumble, spoil) before you scale - packaging is a return-rate tool, not a brand garnish.",
      "Sell to a warm list before spending a rupee on discovery ads; the first 100 orders should come from people who already trust you.",
      "Model three price points in the calculator before locking the packaging - margin decides the pouch, not the label art.",
    ],
  },
  {
    slug: "desk-dust",
    title: "Desk & Dust",
    category: "Stationery",
    product: "Stationery + desk accessories",
    city: "Pune",
    illustration: "desk",
    heroStat: "1,900-person WhatsApp list · 71% repeat",
    statBand: [
      { value: "1,900", label: "WhatsApp list @ 5 months" },
      { value: "71%", label: "Repeat revenue" },
      { value: "0", label: "Paid ad spend" },
      { value: "1", label: "SKU live at a time" },
    ],
    chapters: [
      {
        heading: "The idea",
        body: "A solo stationery brand with a strict rule: one SKU live at a time. The founder believed that a single product, done with taste, would beat ten products done lazily - and that the list would be the brand, not the product.",
        quote: "One SKU live. Everything else is inventory risk.",
      },
      {
        heading: "The math",
        body: "Stationery margins look thin until you remove paid acquisition. At 71% repeat revenue, blended CAC collapsed to near zero - the unit economics flipped from 'how much to acquire' to 'how many to retain.' The calculator showed break-even at 40 orders/month, which the list hit by month two.",
        quote: "Once retention pays for the customer, CAC stops being the problem.",
      },
      {
        heading: "The build",
        body: "The brand was a system, not a logo: a consistent photo system shot on a phone, a single unboxing moment (the desk-dust matte box), and a WhatsApp flow that welcomed each new buyer with one line about the product and one question that seeded the next review.",
        quote: "The box is the brand. The box is the content.",
      },
      {
        heading: "The first 100",
        body: "No ads, no marketplace. The first 100 came from three UGC posts the founder's own customers made - the welcome question did its job. Repeat rate hit 71% by month five, which funded the next SKU without a single rupee of paid spend.",
        quote: "Let the customer's photo be the ad.",
      },
      {
        heading: "What I'd change",
        body: "Build the WhatsApp flow earlier. The first 60 days of list growth were manual - one-on-one replies - which capped how fast the list could grow. A two-field welcome flow (name + what they bought) would have doubled the retention signal per buyer with zero extra time.",
        quote: "Manual replies are the tax you pay for being too early.",
      },
    ],
    takeaways: [
      "One SKU at a time: it keeps inventory risk low, taste high, and the brand legible to a small audience.",
      "Design the unboxing to be the content engine - the box is both the product and the UGC prompt.",
      "Automate the welcome flow before the list gets big enough to drown in it; the two-field flow doubles your retention signal per buyer.",
    ],
  },
  {
    slug: "kaya-daily",
    title: "Kaya Daily",
    category: "Skincare",
    product: "Ayurveda-adjacent skincare",
    city: "Jaipur",
    illustration: "bottle",
    heroStat: "55% CAC headroom · 3 supplier failures",
    statBand: [
      { value: "1", label: "Launch SKU" },
      { value: "55%", label: "CAC headroom" },
      { value: "3", label: "Supplier failures survived" },
      { value: "9", label: "Weeks to first order" },
    ],
    chapters: [
      {
        heading: "The idea",
        body: "A single-SKU skincare brand built around one formula the founder refined with a small Ayurveda-adjacent chemist in Jaipur. The whole brand was a bet on one active, one claim, and one repeat purchase.",
        quote: "One formula, one claim, one reason to come back.",
      },
      {
        heading: "The math",
        body: "Skincare CAC in India is brutal; the founder's defence was headroom, not heroics. A ₹950 AOV with a 62% gross margin gave a max-safe CAC of ₹290. The blended CAC at launch was ₹130 - 55% of the safe line, leaving room to scale without breaking the model.",
        quote: "Headroom is the only CAC metric that matters.",
      },
      {
        heading: "The build",
        body: "Three supplier failures in the first two months: a batch that separated, a label that delaminated, and a courier that mangled 12 boxes. Each was a gate the sample-to-bulk pipeline was built to catch. The fourth supplier passed; the pipeline was the brand, not the hero.",
        quote: "The pipeline is the moat. Suppliers fail; gates don't.",
      },
      {
        heading: "The first 100",
        body: "Nine weeks to first order, then a slow climb to the first 100 over two months. No launch spike - the growth curve was the repeat-purchase curve, which is the one that compounds. The founder's single ad test at week ten confirmed the CAC held under ₹130 at scale.",
        quote: "Slow curves that compound beat spikes that don't.",
      },
      {
        heading: "What I'd change",
        body: "Document the supplier gate from the first failure, not the third. Two months were lost to 'next time it won't happen' - the pipeline only hardened after the third failure. Write the QC checklist after the first miss, not the last.",
        quote: "Write the gate after the first failure, not the last.",
      },
    ],
    takeaways: [
      "In high-CAC categories like skincare, lead with headroom over heroics: know your max-safe CAC and never spend past 70% of it.",
      "Treat the sample-to-bulk pipeline as the brand: every supplier failure is a gate you pre-built, not a crisis you improvise.",
      "Write your QC checklist after the first miss, not the last - the pipeline only hardens if you document it early.",
    ],
  },
];
