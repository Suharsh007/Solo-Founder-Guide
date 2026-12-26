// §9.3 - 12 tools. Each: verdict, whenToUse, whenToSkip, alternatives,
// price, category, soloFit. Prices are indicative - the footer notes
// "check vendor sites for current rates."

export type Category =
  | "Storefront"
  | "Distribution"
  | "Payments"
  | "Fulfilment"
  | "Marketing"
  | "Branding"
  | "Automation"
  | "Finance"
  | "Analytics";

export type Tool = {
  slug: string;
  name: string;
  category: Category;
  verdict: string;
  whenToUse: string;
  whenToSkip: string;
  alternatives: { name: string; why: string }[];
  price: string;
  soloFit: string;
};

export const CATEGORIES: Category[] = [
  "Storefront",
  "Distribution",
  "Payments",
  "Fulfilment",
  "Marketing",
  "Branding",
  "Automation",
  "Finance",
  "Analytics",
];

export const TOOLS: Tool[] = [
  {
    slug: "shopify",
    name: "Shopify (India)",
    category: "Storefront",
    verdict: "The default for a reason - check out the fee math on low AOV before committing.",
    whenToUse:
      "You need a store that just works, with a checkout that doesn't leak, and you plan to add apps later.",
    whenToSkip:
      "Your AOV is under ₹500 - the fixed monthly + per-order fees eat your thin margin. Ropom is cheaper at low AOV.",
    alternatives: [
      { name: "Ropom", why: "Lower fixed cost at low AOV; built-in loyalty + CRM." },
      { name: "Wix / BigCartel", why: "If you only ever need a tiny catalogue, but you'll outgrow both." },
    ],
    price: "≈ ₹3,900/mo + payment fees",
    soloFit: "The minimum-viable storefront for a solo brand: one plan, checkout, and the app store that covers fulfilment later.",
  },
  {
    slug: "ropom",
    name: "Ropom",
    category: "Storefront",
    verdict: "The D2C-native alternative with built-in loyalty and CRM.",
    whenToUse:
      "You're building a repeat-purchase brand in India and want WhatsApp + loyalty wired in from day one.",
    whenToSkip:
      "You need advanced B2B/enterprise workflows - Ropom is tuned for the solo D2C operator, not the enterprise.",
    alternatives: [
      { name: "Shopify", why: "Larger app ecosystem; better if you'll add many integrations." },
    ],
    price: "≈ ₹5,300/mo",
    soloFit: "Loyalty, WhatsApp, and CRM in one - the retention stack a solo brand actually runs on, without three vendors.",
  },
  {
    slug: "marketplaces",
    name: "Amazon / Flipkart Marketplace",
    category: "Distribution",
    verdict: "Not your first month, not your only channel - sequence it.",
    whenToUse:
      "You have 3 months of repeat revenue and want discovery you can't buy with ads; use it as a second channel, not the first.",
    whenToSkip:
      "Month one. Marketplaces bury your margin in commissions and race the price to the bottom. Build the direct list first.",
    alternatives: [
      { name: "Your own storefront", why: "Owns the customer and the margin; the marketplace is the exception, not the plan." },
    ],
    price: "Commission 10–25% + fees",
    soloFit: "A volume channel, not a brand channel - enter it when the direct numbers are green, never before.",
  },
  {
    slug: "razorpay",
    name: "Razorpay",
    category: "Payments",
    verdict: "The plumbing that just works; UPI + cards + netbanking in one.",
    whenToUse: "Always. It's the layer under the storefront, not a decision you lose sleep over.",
    whenToSkip: "Nowhere to skip - but pair it with the right checkout (Ropom/Shopify) rather than raw APIs.",
    alternatives: [
      { name: "Cashfree / Paytm", why: "Comparable; pick by your bank relationship and settlement speed." },
    ],
    price: "≈ 2% + GST per transaction",
    soloFit: "UPI, cards, and netbanking in one API - the lowest-friction path to 'the store can take a payment' (Phase 2 exit).",
  },
  {
    slug: "shiprocket",
    name: "Shiprocket",
    category: "Fulfilment",
    verdict: "Consolidates 10+ couriers; watch the per-shipment fee stack-up.",
    whenToUse: "Once you're dispatching more than ~10 orders/week and managing couriers by hand is eating hours.",
    whenToSkip: "Pre-launch testing runs - a local courier direct is cheaper and faster at volume zero.",
    alternatives: [
      { name: "Dunzo / local dispatch", why: "For hyper-local or pre-launch runs where same-day beats consolidation." },
    ],
    price: "≈ ₹30–60 per shipment + courier",
    soloFit: "One dashboard for every courier, label, and exception - the first automation that pays for itself in hours, not rupees.",
  },
  {
    slug: "dunzo",
    name: "Dunzo & local dispatch",
    category: "Fulfilment",
    verdict: "For pre-launch or hyper-local testing runs.",
    whenToUse: "You're testing a product in one city or need same-day/next-day delivery that a consolidated courier can't beat.",
    whenToSkip: "Nationwide shipping - per-order cost is far higher than a consolidated courier at scale.",
    alternatives: [
      { name: "Shiprocket", why: "Cheaper per-shipment once you're shipping nationwide at volume." },
    ],
    price: "≈ ₹90–150 per delivery (city)",
    soloFit: "The way to run 20 beta orders (Phase 3) in your own city before you build the national dispatch runbook.",
  },
  {
    slug: "meta",
    name: "Meta (Ads + Business Suite)",
    category: "Marketing",
    verdict: "Where D2C discovery actually happens in India - do the math first.",
    whenToUse: "You've cleared the max-safe-CAC line in the calculator and have one offer and one creative tested.",
    whenToSkip:
      "CAC is already at 70%+ of your safe line. Scaling ads that are underwater just scales the loss.",
    alternatives: [
      { name: "Your WhatsApp list", why: "Retention beats discovery; the list is cheaper CAC you already own." },
    ],
    price: "Pay-per-performance; budget your own",
    soloFit: "The discovery channel, run in 30-day loops with a fixed safe-CAC ceiling - the ad math hub is the reference.",
  },
  {
    slug: "whatsapp-business",
    name: "WhatsApp Business",
    category: "Marketing",
    verdict: "Your real retention channel; build the flows that earn it.",
    whenToUse: "From day one. It's the cheapest repeat-purchase engine in India and the asset the Chai Cup and Desk & Dust both ran on.",
    whenToSkip: "If you'll treat it as a broadcast-only megaphone - without a welcome flow and a repeat loop it's just noise.",
    alternatives: [
      { name: "Email (Brevo)", why: "Reachable, but opt-in rates in India are far lower than WhatsApp." },
    ],
    price: "Free to start; per-message at scale",
    soloFit: "The list is the product (Marketing hub). Pair with an automation flow - that's the earn side of 'earn it.'",
  },
  {
    slug: "canva-pro",
    name: "Canva Pro",
    category: "Branding",
    verdict: "Enough for packaging labels, social, and print-ready PDFs.",
    whenToUse: "For a solo brand's entire visual system: packaging labels, social posts, and one-pagers - no designer needed.",
    whenToSkip: "When packaging is print-critical and your printer's CMYK profile is finicky - export a pre-press check first.",
    alternatives: [
      { name: "Figma", why: "More control for the label system; steeper but worth it at packaging scale." },
    ],
    price: "≈ ₹200–250/mo",
    soloFit: "The ₹5,000 packaging stack (§Branding) is designable in Canva - the tool cost is under 2% of the packaging budget.",
  },
  {
    slug: "make-com",
    name: "Make.com",
    category: "Automation",
    verdict: "Glue for everything; build the 6 flows worth building first.",
    whenToUse: "To wire order → fulfilment → WhatsApp → analytics without touching a single API by hand.",
    whenToSkip: "For your first 10 orders - manual is faster; automate the moment the flow repeats more than twice a week.",
    alternatives: [
      { name: "Zapier", why: "Simpler UI, pricier at volume; Make is the better solo-scale pick in INR terms." },
    ],
    price: "≈ ₹450–1,500/mo by usage",
    soloFit: "The six flows in the Automation hub (order sync, dispatch confirm, return, review ask, weekly P&L, list growth) are Make's home turf.",
  },
  {
    slug: "zoho-books",
    name: "Zoho Books",
    category: "Finance",
    verdict: "GST-compliant invoicing and the monthly close that takes an hour.",
    whenToUse: "The moment you're filing GST - invoicing, compliance, and the monthly P&L that the calculator should reconcile against.",
    whenToSkip: "Before your first ₹1L of revenue, a spreadsheet is faster; switch the instant you cross the GST threshold.",
    alternatives: [
      { name: "ClearTax / Comply", why: "Pure compliance; pair with your own bookkeeping, not a replacement for it." },
    ],
    price: "≈ ₹700–1,500/mo",
    soloFit: "The month-end close that takes an hour - the number you feed the calculator every month to keep the model honest.",
  },
  {
    slug: "ga4-capi",
    name: "GA4 + Meta CAPI",
    category: "Analytics",
    verdict: "The minimum honest picture of where money actually comes from.",
    whenToUse: "From your first ad: CAPI feeds Meta the events the browser blocks, so your ad CAC is real, not inflated.",
    whenToSkip: "Pre-launch - there's nothing to measure yet; don't wire a dashboard before there's a signal.",
    alternatives: [
      { name: "Mixpanel", why: "Better for funnel detail; GA4 + CAPI is the minimum viable picture at solo scale." },
    ],
    price: "Free",
    soloFit: "The two tools that keep the calculator honest: GA4 for the funnel, CAPI for the ad numbers the browser hides.",
  },
];
