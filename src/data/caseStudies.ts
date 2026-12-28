// §9.2 - 3 anonymized archetype studies ("Based on an actual solo founder.
// Details changed."). Each: stat band, 5 chapters told as a story,
// a "Steal this part" box, and a link to /calculator.
// Voice rules: the founder telling what happened, not a summary.
// Short lines. Keep every real number. No pull-quote. No maxim.

export type Chapter = { heading: string; body: string };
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
        body: "It started with a grandmother's recipe. The founder made a batch for friends, and the friends kept asking for more. Not politely. They asked for a second batch. Then a third.\n\nNobody set out to build a company. The goal was to stop running out of the batch people kept asking about. It only became a business when the asking stopped feeling like a favour.",
      },
      {
        heading: "The math",
        body: "Before packaging a single unit, the founder ran the numbers. ₹290 AOV. 68% gross margin after the ₹40 packaging. ₹85 dispatch. And a blended CAC kept under ₹120 by selling to a WhatsApp list they already had, not by running ads.\n\nThe calculator showed over ₹30 of profit per order. That one line was the go decision. They had green before a box was printed.",
      },
      {
        heading: "The build",
        body: "The first batch leaked. Chai mix, in paper packets, arriving at customers' doors as brown powder.\n\nThe fix was boring. A ₹15 foil pouch from the same supplier.\n\nReturns went from 19% to 4%. No ad campaign came close to doing that. The supplier was in a Mumbai food cluster, and the FSSAI paperwork got filed in parallel while the first batch was finishing.",
      },
      {
        heading: "The first 100",
        body: "No ads. No marketplace. The first 100 orders came from 20 beta testers and 80 people on the repeat list.\n\nThe only growth move was the unboxing. A thank-you card with one line, asking the buyer to post a story of their morning chai. Two minutes for the customer, nothing for the brand. The card did more marketing than the ad budget that came later.",
      },
      {
        heading: "What I'd change",
        body: "Start the list on day one, not day 40. The 60 days before the soft launch were the cheapest customers this brand will ever get. A third of that window was spent deciding on the pouch.\n\nLock the packaging earlier. Keep the list warm the whole time. The list is the one thing you keep; everything else is inventory.",
      },
    ],
    takeaways: [
      "Fix the physical failure first. A leak, a crumble, a spoil. Packaging is a return-rate tool, not a garnish.",
      "Sell to a warm list before you spend a rupee on ads. The first 100 should come from people who already know you.",
      "Model three price points before you lock the packaging. Margin picks the pouch, not the label art.",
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
        body: "One rule, on day one: one SKU live at a time.\n\nThe founder's bet was that a single product done with taste would beat ten done lazily. And that the list would be the brand, not the product. You can only defend one product well when you're the only one making it.",
      },
      {
        heading: "The math",
        body: "Stationery margins look thin. They are, until you remove paid acquisition.\n\nAt 71% repeat revenue, the blended CAC fell to near zero. The unit economics flipped from 'how much to acquire' to 'how many to keep.' The calculator showed break-even at 40 orders a month, and the list hit that by the second one.",
      },
      {
        heading: "The build",
        body: "The brand was a system, not a logo. A consistent photo setup shot on a phone. One unboxing moment, the matte desk box. And a WhatsApp flow that welcomed each new buyer with one line about the product and one question that seeded the next review.\n\nThe box was both the product and the prompt. Open it, and you're ready to post about it.",
      },
      {
        heading: "The first 100",
        body: "No ads. No marketplace. The first 100 came from three UGC posts that the founder's own customers made. The welcome question did its job.\n\nBy month five, repeat was at 71%. That funded the next SKU without a single rupee of paid spend.",
      },
      {
        heading: "What I'd change",
        body: "Build the WhatsApp flow earlier. The first 60 days of list growth were manual, one-on-one replies. And that capped how fast the list could grow.\n\nA two-field welcome, name and what they bought, would have doubled the retention signal per buyer. With zero extra time. Manual replies are the tax you pay for being too early.",
      },
    ],
    takeaways: [
      "One SKU at a time keeps inventory risk low and the brand legible to a small audience.",
      "Design the unboxing to be where the content comes from. The box is the product and the prompt at once.",
      "Automate the welcome flow before the list gets too big to drown in it. Two fields, done early.",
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
        body: "One formula. Refined with a small ayurveda-adjacent chemist in Jaipur.\n\nThe whole brand was a bet on one active, one claim, and one reason to come back. No line extension. No second SKU. The idea was to be the one bottle, done right, that people reorder.",
      },
      {
        heading: "The math",
        body: "Skincare CAC in India is brutal. The defence was headroom, not heroics.\n\nA ₹950 AOV with a 62% gross margin gave a max-safe CAC of ₹290. The blended CAC at launch was ₹130. That's 55% of the safe line. Which left room to scale without breaking the model.",
      },
      {
        heading: "The build",
        body: "Three supplier failures in the first two months. A batch that separated. A label that delaminated. A courier that mangled 12 boxes.\n\nEach one was a gate the sample-to-bulk pipeline was built to catch. The fourth supplier passed. The pipeline was the brand. The individual supplier wasn't the hero.",
      },
      {
        heading: "The first 100",
        body: "Nine weeks to the first order. Then a slow climb to the first 100 over two months.\n\nNo launch spike. The growth curve was the repeat-purchase curve, which is the one that keeps going. A single ad test at week ten confirmed the CAC held under ₹130 at scale. Slow, but steady.",
      },
      {
        heading: "What I'd change",
        body: "Document the supplier gate after the first failure, not the third.\n\nTwo months were lost to 'next time it won't happen.' The pipeline only hardened after the third miss.\n\nWrite the QC checklist after the first miss. Not the last. By then it's too late to have avoided the two in between.",
      },
    ],
    takeaways: [
      "In high-CAC categories like skincare, lead with headroom. Know your max-safe CAC and never spend past 70% of it.",
      "Treat the sample-to-bulk pipeline as the brand. Every supplier failure is a gate you pre-built, not a crisis to improvise.",
      "Write the QC checklist after the first miss, not the last. Document early or the pipeline never hardens.",
    ],
  },
];
