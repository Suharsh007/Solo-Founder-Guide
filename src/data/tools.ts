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
    verdict: "Works. Just check the fee math on low AOV first.",
    whenToUse:
      "You want a store that just works, a checkout that doesn't leak, and you'll add apps later.",
    whenToSkip:
      "Your AOV is under ₹500. The fixed monthly plus per-order fees eat a thin margin. Ropom is cheaper at that level.",
    alternatives: [
      { name: "Ropom", why: "Lower fixed cost at low AOV. Loyalty and CRM built in." },
      { name: "Wix / BigCartel", why: "Fine for a tiny catalogue. You'll outgrow both." },
    ],
    price: "≈ ₹3,900/mo + payment fees",
    soloFit: "The smallest storefront that works: one plan, a checkout, and the app store that covers fulfilment later.",
  },
  {
    slug: "ropom",
    name: "Ropom",
    category: "Storefront",
    verdict: "The D2C-native option. Loyalty and CRM come with it.",
    whenToUse:
      "You're building a repeat-purchase brand in India and want WhatsApp plus loyalty wired in from day one.",
    whenToSkip:
      "You need advanced B2B or enterprise workflows. Ropom is tuned for the solo operator, not the enterprise.",
    alternatives: [
      { name: "Shopify", why: "Bigger app ecosystem. Better if you'll add many integrations." },
    ],
    price: "≈ ₹5,300/mo",
    soloFit: "Loyalty, WhatsApp, and CRM in one place. The retention setup a solo brand actually runs on, without three vendors.",
  },
  {
    slug: "marketplaces",
    name: "Amazon / Flipkart Marketplace",
    category: "Distribution",
    verdict: "Not your first month. Not your only channel. Sequence it.",
    whenToUse:
      "You have 3 months of repeat revenue and want discovery you can't buy with ads. Use it as a second channel, not the first.",
    whenToSkip:
      "Month one. Marketplaces bury your margin in commissions and race the price to the bottom. Build the direct list first.",
    alternatives: [
      { name: "Your own storefront", why: "You own the customer and the margin. The marketplace is the exception, not the plan." },
    ],
    price: "Commission 10-25% + fees",
    soloFit: "A volume channel, not a brand channel. Enter it when the direct numbers are green, not before.",
  },
  {
    slug: "razorpay",
    name: "Razorpay",
    category: "Payments",
    verdict: "Just works. UPI, cards, netbanking in one.",
    whenToUse: "Always. It's the layer under the storefront, not a decision you lose sleep over.",
    whenToSkip: "Nowhere to skip. But pair it with the right checkout (Ropom or Shopify), not raw APIs.",
    alternatives: [
      { name: "Cashfree / Paytm", why: "Comparable. Pick by your bank relationship and settlement speed." },
    ],
    price: "≈ 2% + GST per transaction",
    soloFit: "UPI, cards, and netbanking in one API. The least-friction path to 'the store can take a payment.'",
  },
  {
    slug: "shiprocket",
    name: "Shiprocket",
    category: "Fulfilment",
    verdict: "Puts 10+ couriers in one place. Watch the per-shipment fees add up.",
    whenToUse: "Once you're dispatching more than about 10 orders a week and managing couriers by hand is eating hours.",
    whenToSkip: "Pre-launch test runs. A local courier direct is cheaper and faster at zero volume.",
    alternatives: [
      { name: "Dunzo / local dispatch", why: "For one city or a pre-launch run, where same-day beats consolidation." },
    ],
    price: "≈ ₹30-60 per shipment + courier",
    soloFit: "One dashboard for every courier, label, and exception. The first automation that pays for itself in hours, not rupees.",
  },
  {
    slug: "dunzo",
    name: "Dunzo & local dispatch",
    category: "Fulfilment",
    verdict: "For pre-launch or one-city test runs.",
    whenToUse: "You're testing a product in one city, or need same-day delivery a consolidated courier can't beat.",
    whenToSkip: "Nationwide shipping. Per-order cost is far higher than a consolidated courier at scale.",
    alternatives: [
      { name: "Shiprocket", why: "Cheaper per shipment once you're shipping nationwide at volume." },
    ],
    price: "≈ ₹90-150 per delivery (city)",
    soloFit: "The way to run 20 beta orders in your own city before you build the national dispatch setup.",
  },
  {
    slug: "meta",
    name: "Meta (Ads + Business Suite)",
    category: "Marketing",
    verdict: "Where D2C discovery happens in India. Do the math first.",
    whenToUse: "You've cleared the max-safe-CAC line in the calculator, and have one offer and one creative tested.",
    whenToSkip:
      "Your CAC is already at 70% or more of the safe line. Scaling ads that are underwater just scales the loss.",
    alternatives: [
      { name: "Your WhatsApp list", why: "Retention beats discovery. The list is the cheaper CAC you already own." },
    ],
    price: "Pay-per-performance; budget your own",
    soloFit: "The discovery channel, run in 30-day loops with a fixed safe-CAC ceiling. The ad math hub is the reference.",
  },
  {
    slug: "whatsapp-business",
    name: "WhatsApp Business",
    category: "Marketing",
    verdict: "Your real retention channel. Build the flows that earn it.",
    whenToUse: "From day one. It's the cheapest repeat-purchase setup in India, and the thing both Chai Cup and Desk & Dust ran on.",
    whenToSkip: "If you'll treat it as a broadcast-only megaphone. Without a welcome flow and a repeat loop, it's just noise.",
    alternatives: [
      { name: "Email (Brevo)", why: "Reachable, but opt-in rates in India are far lower than WhatsApp." },
    ],
    price: "Free to start; per-message at scale",
    soloFit: "The list is the product. Pair it with an automation flow, that's the earn side of it.",
  },
  {
    slug: "canva-pro",
    name: "Canva Pro",
    category: "Branding",
    verdict: "Enough for labels, social, and print-ready PDFs.",
    whenToUse: "For a solo brand's whole visual system: packaging labels, social posts, one-pagers. No designer needed.",
    whenToSkip: "When packaging is print-critical and your printer's CMYK profile is finicky. Export a pre-press check first.",
    alternatives: [
      { name: "Figma", why: "More control for the label system. Steeper, but worth it at packaging scale." },
    ],
    price: "≈ ₹200-250/mo",
    soloFit: "The ₹5,000 packaging is designable in Canva. The tool cost is under 2% of the packaging budget.",
  },
  {
    slug: "make-com",
    name: "Make.com",
    category: "Automation",
    verdict: "The glue for everything. Build the six flows that matter first.",
    whenToUse: "To wire order to fulfilment to WhatsApp to analytics, without touching a single API by hand.",
    whenToSkip: "For your first 10 orders. Manual is faster. Automate the moment a flow repeats more than twice a week.",
    alternatives: [
      { name: "Zapier", why: "Simpler UI, pricier at volume. Make is the better solo-scale pick in INR terms." },
    ],
    price: "≈ ₹450-1,500/mo by usage",
    soloFit: "The six flows in the Automation hub are Make's home turf: order sync, dispatch confirm, return, review ask, weekly P&L, list growth.",
  },
  {
    slug: "zoho-books",
    name: "Zoho Books",
    category: "Finance",
    verdict: "GST-compliant invoicing. The monthly close takes an hour.",
    whenToUse: "The moment you're filing GST. Invoicing, compliance, and the monthly P&L the calculator should reconcile against.",
    whenToSkip: "Before your first ₹1L of revenue, a spreadsheet is faster. Switch the instant you cross the GST threshold.",
    alternatives: [
      { name: "ClearTax / Comply", why: "Pure compliance. Pair it with your own bookkeeping, don't replace it." },
    ],
    price: "≈ ₹700-1,500/mo",
    soloFit: "The month-end close that takes an hour. That's the number you feed the calculator every month to keep the model honest.",
  },
  {
    slug: "ga4-capi",
    name: "GA4 + Meta CAPI",
    category: "Analytics",
    verdict: "The minimum honest picture of where money actually comes from.",
    whenToUse: "From your first ad. CAPI feeds Meta the events the browser blocks, so your ad CAC is real, not inflated.",
    whenToSkip: "Pre-launch. There's nothing to measure yet. Don't wire a dashboard before there's a signal.",
    alternatives: [
      { name: "Mixpanel", why: "Better for funnel detail. GA4 plus CAPI is the minimum viable picture at solo scale." },
    ],
    price: "Free",
    soloFit: "The two tools that keep the calculator honest: GA4 for the funnel, CAPI for the ad numbers the browser hides.",
  },
];
