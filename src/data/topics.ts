// §8 / §9.1 - the 6 topic hubs. DiagramSpec is the data contract that
// ui/Diagram.tsx renders generically: type + nodes/flow. Sourcing is the
// fully-written reference hub; the other 5 ship with structured playbooks
// and are flagged // TODO: deepen where a section is thinner than ~150 words.

export type DiagramSpec =
  | { type: "rings"; title: string; rings: string[]; caption: string }
  | {
      type: "lines";
      title: string;
      series: { label: string; points: number[] }[];
      caption?: string;
    }
  | {
      type: "map";
      title: string;
      dots: { name: string; note: string; x: number; y: number }[];
    }
  | {
      type: "flow";
      title: string;
      steps: { label: string; gate?: string }[];
      caption?: string;
    }
  | {
      type: "fillblanks";
      title: string;
      frame: string;
      example: string;
    }
  | { type: "tiers"; title: string; tiers: { label: string; value: string }[] }
  | { type: "waterfall"; title: string; caption?: string }
  | {
      type: "donut";
      title: string;
      slices: { label: string; value: number; color: string }[];
      markerLabel: string;
      markerValue: number;
    }
  | {
      type: "ladder";
      title: string;
      rungs: { label: string; sub: string; start?: boolean }[]; // bottom → top
    }
  | { type: "loop"; title: string; steps: string[] }
  | {
      type: "matrix";
      title: string;
      xLabel: string;
      yLabel: string;
      quadrants: { label: string; verdict: string; example: string }[]; // TL, BL, TR, BR
    }
  | { type: "rows"; title: string; rows: { label: string; tag: string }[] };

export type Topic = {
  slug: string;
  folio: string; // "HUB 02"
  title: string;
  headline: string; // a claim, not a description
  intro: string;
  playbook: { heading: string; body: string }[];
  pullQuote: string;
  quickWins: string[];
  visuals: DiagramSpec[];
  guides: { title: string; oneLiner: string; body: string }[];
  prev?: string;
  next?: string;
};

export const topicOrder = [
  "product",
  "sourcing",
  "branding",
  "economics",
  "marketing",
  "automation",
] as const;

export const getTopic = (slug?: string) =>
  TOPICS.find((t) => t.slug === slug);

export const TOPICS: Topic[] = [
  // ─────────────────────────── HUB 01 - PRODUCT ───────────────────────────
  {
    slug: "product",
    folio: "HUB 01",
    title: "Product",
    headline: "Pick the product you can win alone.",
    intro:
      "Most solo founders pick what they love and hope the market agrees. The filters below do the reverse: they start from what one person can physically ship, and only then ask what sells. The product decision is 80% of the business decision - get it wrong and no amount of marketing recovers it.",
    // TODO: deepen - every section under ~150 words until Phase 5
    playbook: [
      {
        heading: "The five-ring filter",
        body: "Run every idea through five tests: light & shippable, long shelf-life, low returns, repeat purchase, 50%+ gross margin. A chai mix passes four of five. A custom t-shirt fails repeat. A glassware set fails returns. A product that survives 3 rings gets a prototype. 4 or more gets inventory.",
      },
      {
        heading: "Repeat beats spike",
        body: "One-time products pay you once; over 12 months the revenue line goes flat while fixed costs stay. Repeat products compound: at 30% of buyers returning in month two, your third order is nearly free - CAC was paid on order one. Model the repeat version of the product, not the first sale.",
      },
      {
        heading: "Price from day one",
        body: "Set price at 2.5–3× landed cost before the first order ships. A ₹120 cost base wants a ₹350–390 AOV, not a ₹199 'entry price.' The entry price is the one you can't recover, because price anchoring means you only move up later - and every ₹ you add later is a customer you lose.",
      },
      {
        heading: "Kill a product fast",
        body: "Set the kill date on day one: 60 days to target sell-through (say, 40% of a 200-unit batch). Below the line by day 60, you reprice down a tier or kill - not 'give it another month.' Every extra month of dead stock is working capital that can't fund the next idea.",
      },
      {
        heading: "The solo advantage",
        body: "One person can be the entire QA pipeline: you taste every batch, you pack every box, you read every return note. That's the moat no five-person team has - information density. The product that survives in your hands will survive in theirs; it just takes the humility to check.",
      },
    ],
    pullQuote:
      "A product that survives 3 of 5 rings gets a prototype. 4 or more gets inventory.",
    quickWins: [
      "Screen 20 ideas in one evening with the five-ring filter - only 3-ring survivors make the shortlist.",
      "Before ordering, write the repeat-purchase math: 30% returning in month two, what does LTV cover?",
      "Set the kill date now, in writing: 60 days, 40% of batch sold, or reprice.",
    ],
    visuals: [
      {
        type: "rings",
        title: "The solo product filter",
        rings: [
          "Light & shippable",
          "Long shelf-life",
          "Low returns",
          "Repeat purchase",
          "50%+ gross margin",
        ],
        caption:
          "A product that survives 3 of 5 rings gets a prototype. 4+ gets inventory.",
      },
      {
        type: "lines",
        title: "Repeat vs one-time revenue, 12 months",
        series: [
          { label: "One-time product", points: [1, 1.4, 0.4, 0.3, 0.3, 0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2] },
          { label: "Repeat product", points: [0.4, 0.8, 1.3, 1.8, 2.4, 3, 3.6, 4.2, 4.8, 5.4, 6, 6.6] },
        ],
        caption: "One-time spikes then flatlines. Repeat compounds - by month 12 it's 5× the one-time line.",
      },
    ],
    guides: [
      {
        title: "Validating without inventory",
        oneLiner: "Twenty pre-orders on WhatsApp before the first batch is manufactured.",
        body: "Before a batch exists, pre-sell: a one-paragraph offer to 200 warm contacts (friends, past customers, your list), a 40% deposit, a 3-week delivery promise. Twenty paid pre-orders at ₹350 is the cheapest market research that exists - it costs time, not capital. Fewer than ten, and the price or the offer is wrong, not the product. Record every response in writing; the pattern of pushback tells you more than the pattern of purchases. The founders who skipped this step - who printed the batch on vibes - are the ones sitting on 800 units of 'the good one' at month four.",
      },
      {
        title: "The repeat-purchase filter",
        oneLiner: "The question that separates a business from a one-night stand.",
        body: "Ask one question per idea: 'What makes this person come back in 30 days?' If the answer is 'nothing,' it's a gifting product - sellable, but not a business. Chai mix, coffee, skincare, stationery consumables: the answer is built in. Apparel and decor: the answer is a campaign - you have to earn the repeat with a new season, a new colour, a new hook. Know which you're in before you buy stock. The repeat-purchase number is also the number that moves the calculator: a 30% repeat rate at month two shifts the model from 'scaling with ads' to 'scaling with retention,' and retention is the one CAC that doesn't go up.",
      },
      {
        title: "Killing a product fast",
        oneLiner: "The 60-day rule and the exit that funds the next idea.",
        // TODO: deepen
        body: "Day 60: below 40% of batch sold. Three exits, in order of preference: reprice down one tier (never up, in the first 90 days); bundle with a fast mover (it carries the slow one); liquidate at 60% of cost to a marketplace. The exit is the feature, not the failure - the working capital you recover is what funds the next idea.",
      },
    ],
    next: "sourcing",
  },

  // ─────────────────────────── HUB 03 - SOURCING (reference) ───────────────────────────
  {
    slug: "sourcing",
    folio: "HUB 02",
    title: "Sourcing",
    headline: "Your supplier is the product.",
    intro:
      "The product is the supplier. Not the idea, not the label, not the campaign - the person on the other end of the PO who actually makes the thing. Every number that looks different between you and a competitor who 'sourced better' is a decision that was made in that relationship, not on the ad dashboard. This hub is the full playbook: clusters, MOQ script, sample gates, first-batch rules, white-label math, and the working-capital cost of stock you haven't sold yet.",
    playbook: [
      {
        heading: "Clusters beat cities",
        body: "Indian manufacturing lives in clusters, not metros. Tiruppur runs a large share of the world's knitwear - 300–500-unit MOQs per colourway are the norm there, and a fabric-to-finished-garment walk-through fits in one afternoon. Surat does synthetic fabric, home textiles, and ready-made at scale; Kutch does the handicraft and block-print work that can't be made anywhere else; Kerala runs the ayurveda and natural-cosmetics plants; Nashik–Mumbai is food and beverage; Rajasthan is home decor and jewellery. Pick the cluster, not the category. Forty percent of your sourcing time is logistics distance, and a cluster puts the fabric, the cut, the stitch, and the print within a 40-minute drive of each other.",
      },
      {
        heading: "MOQs are prices, not laws",
        body: "The number on the first quote is the opening position, not the answer. A solo brand's first order is 200–500 units; the script that gets you there: (1) lead with a six-month sell-through forecast, not a one-off request; (2) offer 50% prepayment in exchange for a lower MOQ; (3) cut the colourways - three, not ten; (4) commit a reorder date on the phone. Do all four and a 500-unit minimum usually lands at 250–300, with a prepay that you'll fund from the launch pre-sell. Never pay 100% advance on a first batch; the 50/50 split with 10% held to QC pass is the shape that protects you without being rude.",
      },
      {
        heading: "The sample is a gate, not a formality",
        body: "Three samples, each with a written gate. Pre-production sample: spec sheet checked line by line - fabric weight, measurement tolerance, colour against the physical swatch you hold, not a photo. Production sample: the exact fabric from the actual bulk lot, sewn on the actual line. Bulk: released only after the production sample passes. If you don't write the gate before the sample ships, you haven't written a QC plan, you've written a hope. The 10-rupee difference between 'feels right' and 'within tolerance' is the entire first-batch risk.",
      },
      {
        heading: "The first-batch rule",
        body: "200–500 units, 2–4 weeks of sell-through, nothing more. The first batch is tuition: it teaches you the real dispatch weight (which moves your courier rate), the real packaging failure mode (which the unboxing photos will show you), and the real return rate (which the calculator's return-rate slider is waiting for). A batch that covers six months is a business plan, not a first batch - and the month when it's wrong is the month you can't buy your way out of.",
      },
      {
        heading: "When to skip the manufacturer",
        body: "White-label is the solo founder's quiet superpower: rent the plant, own the label. For food, an FSSAI-registered commercial kitchen will produce your chai mix or spice blend to spec; for ayurveda-adjacent skincare, a GMP-certated plant handles formulation and your brand sits on top; for stationery, a D2C-focused printer does the whole run. White-label is right when the margin delta is under 15% and your differentiator is taste and copy, not formula. The moment the formula is the moat - a blend you can defend - you in-source, and you bring a written QC plan with you.",
      },
      {
        heading: "Compliance is a sourcing decision",
        body: "The license you need is decided by what you make, not what you sell: FSSAI basic for food (state-level, a few thousand rupees a year), AYUSH registration for ayurveda-adjacent claims, the Textile Labelling Act for anything with fibre content, and GST registration the moment you cross the threshold - which for a moving business is faster than you think. Budget the paperwork as a line in the sourcing cost, not a surprise: the FSSAI timeline alone is 6–10 weeks, and it has to be in place before the batch ships, not after the first customer asks.",
      },
      {
        heading: "The working-capital cost of stock",
        body: "The landed cost of the unit is not the cost of the unit. Add the freight to your warehouse (₹30–60/kg for a consolidated LCL, more for express), the packaging stack (₹15–40), the 8% return reserve the calculator models, and - the one everyone forgets - the capital sitting in the batch: 300 units at ₹120 landed is ₹36,000 for the 6–10 weeks between dispatch and the last sale. That's the real reason the first batch is small. A batch you can't afford to be wrong on is a batch that's too big.",
      },
      {
        heading: "The supplier you don't have yet",
        body: "One qualified backup per critical input, before you need it. The Kaya Daily reference in the case studies survived three supplier failures in eight weeks because the sample-to-bulk pipeline was the brand, not the hero. A backup supplier isn't a second source of the same goods - it's the same spec, a different plant, qualified to your QC gate. The gate is the moat. Suppliers fail; gates don't.",
      },
      {
        heading: "Feed the calculator, not the spreadsheet",
        body: "The sourcing number that matters is the one that moves the model: landed cost per unit, packaging stack, the return rate you'll actually see. Pull the first-batch numbers back into the calculator at day 60 and compare against the green you planned for. If the batch moved the model into red, the next batch is a different size, a different price point, or a different product - that's the feedback loop the 90-day timeline's Proof exit criteria is built around.",
      },
    ],
    pullQuote:
      "The pipeline is the moat. Suppliers fail; gates don't.",
    quickWins: [
      "Call the cluster, not the trade-fair catalogue: a 200-unit quote in hand beats a 10,000-unit quote by phone.",
      "Run the MOQ script: six-month forecast, 50% prepay, three colourways, a committed reorder date.",
      "Write the sample gate before the sample ships - spec, tolerance, colour against the physical swatch.",
    ],
    visuals: [
      {
        type: "map",
        title: "Supplier map of India",
        dots: [
          { name: "Tiruppur", note: "Knits - 300–500 unit MOQs", x: 52, y: 68 },
          { name: "Surat", note: "Fabrics, home textiles", x: 30, y: 44 },
          { name: "Kutch", note: "Handicrafts, block print", x: 22, y: 38 },
          { name: "Kerala", note: "Ayurveda, natural cosmetics", x: 44, y: 80 },
          { name: "Rajasthan", note: "Home decor, jewellery", x: 38, y: 28 },
          { name: "Nashik / Mumbai", note: "Food & beverage", x: 30, y: 52 },
        ],
      },
      {
        type: "flow",
        title: "Sample → QC → Bulk pipeline",
        steps: [
          { label: "Pre-production sample", gate: "Spec sheet, 100% check" },
          { label: "Production sample", gate: "Actual bulk fabric, actual line" },
          { label: "QC gate", gate: "Tolerances in writing, swatch in hand" },
          { label: "Bulk release", gate: "10% held to QC pass" },
        ],
        caption: "No next step until the gate passes. That's the whole discipline.",
      },
    ],
    guides: [
      {
        title: "The MOQ negotiation script",
        oneLiner: "Four sentences that get a 500-unit minimum down to 200.",
        body: "The script, in order: (1) 'My six-month sell-through forecast is 1,200 units; this is the first of four batches.' - volume commitment in exchange for a smaller first. (2) 'I'll prepay 50% on dispatch' - prepayment is the currency that buys MOQ flexibility. (3) 'Can we run three colourways on the first batch, not ten?' - fewer SKUs is fewer MOQs per unit. (4) 'If batch one sells in eight weeks, batch two is 800 units, same spec.' The reorder commitment is what actually moves the number. Close with the date, not the hope.",
      },
      {
        title: "QC that isn't theatre",
        oneLiner: "AQL on a solo budget: 100% check on batch one, sampling on the rest.",
        body: "The first batch gets a 100% check - you're buying the data, not saving the hour. Every measurement, every swatch match, every stitch count, against the written spec. After batch one, move to AQL 2.5 sampling (a 50-unit batch draws 12; a 300-unit batch draws 32) and hold 10% of payment to the pass. The theatre is the checklist that looks good in a folder; the discipline is the written tolerance that decides the pass before the batch ships. 'Feels right' is not a QC result.",
      },
      {
        title: "When to skip the manufacturer",
        oneLiner: "White-label is the solo founder's secret: rent the plant, own the label.",
        body: "The rule: white-label when the margin delta over in-sourcing is under 15% and the differentiator is taste and copy. For food, an FSSAI-registered commercial kitchen produces your chai mix to spec; for ayurveda-adjacent skincare, a GMP-certified plant handles formulation; for stationery, a D2C-focused printer does the whole run. The moment the formula is the moat - a blend you can defend, a process you can't hand off - you in-source, and you bring the written QC plan with you. The label is always yours; the plant is a line in the unit cost.",
      },
    ],
    prev: "product",
    next: "branding",
  },

  // ─────────────────────────── HUB 03 - BRANDING ───────────────────────────
  {
    slug: "branding",
    folio: "HUB 03",
    title: "Branding",
    headline: "Positioning is a decision, not a vibe.",
    intro:
      "A solo brand has one job before the first ad: one sentence that tells a stranger what you are, for whom, and why you're the one. Everything downstream - the packaging stack, the photo system, the ad creative - is that sentence made physical. Get the sentence right and the budget can be small. Get it wrong and no budget is large enough.",
    // TODO: deepen - sections under ~150 words
    playbook: [
      {
        heading: "The one-line positioning",
        body: "For [person], who [pain], [brand] is the [category] that [difference]. The chai mix brand: 'For people who drink chai every morning, Chai Cup is the home-baked mix that actually tastes like the one at home.' One line, not a tagline - a decision. Every asset that follows is judged against it.",
      },
      {
        heading: "A name that survives",
        body: "Four tests: searchable on Google without a competitor owning the top result, short enough to say in a WhatsApp voice note, .in available, and pronounceable over a phone line by a stranger. The name is the first unboxing - the customer types it before they open the box. A name that fails test one is a paid-ad tax for the life of the brand.",
      },
      {
        heading: "The ₹5,000 packaging stack",
        body: "Three tiers: the label (product, batch, FSSAI - ₹1,500), the unboxing moment (tissue, a thank-you card that seeds a UGC post - ₹2,000), and the box (print, not sticker - ₹1,500). The card is the marketing, the box is the brand, the label is the law. Order all three at once; the tier that ships last is the one that breaks the unboxing.",
      },
      {
        heading: "The photo system that doesn't need a photographer",
        body: "One light (a ring light or a window), white background, three shots per SKU: the hero (product, no props), the context (product in the moment it's used), and the detail (label, texture, batch code). Shoot on a phone, crop in Canva. A consistent system beats a one-off shoot - the customer who sees the same light, the same angle, the same crop across ten posts is the customer who trusts the product.",
      },
      {
        heading: "Category or disruptor: pick one",
        body: "'We're not X, we're the Y that Z' is one decision, not both. Pick the category you own (chai mix, desk stationery) and state the difference (home-baked, not factory). The disruptor move ('we're not a tea brand, we're a morning ritual') spends the same budget on abstraction the customer has to decode twice. One category, one difference, one sentence.",
      },
    ],
    pullQuote:
      "The box is the brand. The box is the content.",
    quickWins: [
      "Write the one-line positioning today - every packaging, ad, and post is judged against it.",
      "Run the name through the four tests before you pay for the print; the name is the first unboxing.",
      "Order the ₹5,000 stack as one PO - label, card, box - so the tiers ship together.",
    ],
    visuals: [
      {
        type: "fillblanks",
        title: "Positioning on one line",
        frame: "For [person], who [pain], [brand] is the [category] that [difference]",
        example:
          "For people who drink chai every morning, Chai Cup is the home-baked mix that actually tastes like the one at home.",
      },
      {
        type: "tiers",
        title: "The ₹5,000 packaging stack",
        tiers: [
          { label: "Label", value: "Product, batch, FSSAI - ₹1,500. The law." },
          { label: "Unboxing moment", value: "Tissue + a thank-you card that seeds a UGC post - ₹2,000. The marketing." },
          { label: "Box", value: "Print, not sticker - ₹1,500. The brand." },
        ],
      },
    ],
    guides: [
      {
        title: "The ₹5,000 packaging stack",
        oneLiner: "Three tiers, one PO, the unboxing that pays for itself in UGC.",
        body: "The stack, in order of what it buys: the label is the law (product, batch, FSSAI number - ₹1,500 for 500 units), the unboxing moment is the marketing (tissue, a thank-you card that asks for one story of the morning chai - ₹2,000), and the box is the brand (print, not sticker, so the outside is the first thing the customer sees - ₹1,500). Order all three as one purchase order; the tier that ships last is the one that breaks the unboxing, and the broken unboxing is the one that doesn't get the UGC post. Keep the batch number visible on the label - the unboxing photo is the only proof a stranger's word-of-mouth post has that this is your product.",
      },
      {
        title: "The photo system",
        oneLiner: "One light, one angle, three shots - consistency beats a one-off shoot.",
        body: "The system: a ring light or a north-facing window, a white background (a sheet, not a backdrop - it's cheaper and it reads cleaner), and three shots per SKU - the hero (product, no props), the context (product in the moment it's used: the cup on the desk, the jar on the kitchen counter), and the detail (label, texture, batch code). Shoot on a phone at 4K, crop in Canva to 4:5 for feed and 1:1 for stories. The customer who sees the same light, the same angle, and the same crop across ten posts is the customer who trusts the product - consistency is the photographer, not the lens. A good system runs for 18 months without reshoots; a one-off shoots every launch.",
      },
      {
        title: "Category or disruptor: pick one",
        oneLiner: "The sentence that costs the same either way - spend it on the category you own.",
        body: "The move: 'We're not X, we're the Y that Z.' It spends the same budget on abstraction the customer has to decode twice. The category version - 'Chai Cup is the home-baked chai mix that actually tastes like the one at home' - costs the customer one decode: what you are, who it's for, why you're the one. The disruptor version - 'we're not a tea brand, we're a morning ritual' - costs two: what a ritual is, and why you're the one to sell it. One category, one difference, one sentence. The sentence is the budget. Write it before you write the first ad, not after the third launch.",
      },
    ],
    prev: "sourcing",
    next: "economics",
  },

  // ─────────────────────────── HUB 04 - ECONOMICS ───────────────────────────
  {
    slug: "economics",
    folio: "HUB 04",
    title: "Economics",
    headline: "The math decides if this works.",
    intro:
      "The solo D2C business is a seven-row P&L that one person can read in an hour. Most founders don't read it - they read the ad dashboard, the Instagram analytics, the courier tracking page - and they miss the only number that tells them whether the business is alive. This hub is the literacy: the seven rows, the ad math before you spend, the cash-flow trap that takes brands that look profitable on paper, and the ₹100/hr rule for your own time.",
    // TODO: deepen - sections under ~150 words
    playbook: [
      {
        heading: "Reading your own P&L",
        body: "Seven rows, monthly: revenue, COGS, fulfilment, CAC, returns, fixed costs, net. The net row is the only one that matters; the other six are the levers. Read it every month, in the calculator, not in a spreadsheet that drifts from the real numbers. The calculator is the P&L; the P&L is the business.",
      },
      {
        heading: "Ad math before you spend",
        body: "The safe line: contribution (AOV − COGS − fulfilment) × 0.7 is the max CAC that keeps the business alive while you scale. Above that, every rupee of ad spend is buying a customer you can't profitably serve. The calculator's 'max safe CAC' output is the number; the discipline is the one that keeps you at or under it. The 70% headroom is the buffer for the month the CAC drifts.",
      },
      {
        heading: "GST, cashflow & the money trap",
        body: "The trap: you pay the supplier in 15 days, the courier in 7, and the customer in 45. For 30 of those 45 days you're funding the business out of pocket. The working-capital line isn't in the P&L - it's the reason a brand that looks profitable on paper runs out of cash. The fix is the 60-day sell-through timer on the first batch, and the prepay structure that keeps the supplier's clock slower than the customer's.",
      },
      {
        heading: "The ₹100/hr rule for your own time",
        body: "If a task costs under ₹100/hr to delegate and you're the bottleneck, delegate it. Above ₹100/hr, keep it - it's the work only you can do. The rule isn't about laziness, it's about the fact that the founder's time is the most expensive input in the P&L and the only one that isn't on it. The hour you spend hand-packing at ₹300/hr is the hour that wasn't spent on the decision only you can make.",
      },
      {
        heading: "The four numbers you check every week",
        body: "Profit per order (the model is alive), CAC against the safe line (the ads aren't bleeding), weeks of inventory (the cash isn't sitting), and repeat rate (the list is doing the work). Four numbers, one hour a week, in the calculator. The brand that watches the four numbers outlives the brand that watches the dashboard.",
      },
    ],
    pullQuote:
      "The calculator is the P&L. The P&L is the business.",
    quickWins: [
      "Run the calculator every month with the real numbers, not the plan - the drift is where the business dies.",
      "Write the safe CAC line on the wall: contribution × 0.7, and never spend past it for two consecutive weeks.",
      "Map the 45-day float: supplier 15, courier 7, customer 45 - the gap is the working-capital line.",
    ],
    visuals: [
      {
        type: "waterfall",
        title: "The per-order waterfall",
        caption:
          "This is what the calculator does: AOV partitioned into cost, and the thin slice that's yours.",
      },
      {
        type: "donut",
        title: "Where max-safe-CAC sits",
        slices: [
          { label: "Safe", value: 268, color: "var(--color-good)" },
          { label: "Tight", value: 74, color: "var(--color-accent)" },
          { label: "Loss", value: 158, color: "var(--color-bad)" },
        ],
        markerLabel: "Max safe CAC",
        markerValue: 268,
      },
    ],
    guides: [
      {
        title: "Ad math before you spend",
        oneLiner: "The safe line and the 30-day test that keeps it honest.",
        body: "The safe line: contribution × 0.7. The 30-day test: run the ad for 30 days at the safe CAC, and if the blended CAC comes in above the line for two consecutive weeks, the creative or the offer is wrong - not the budget. Scaling the budget on a CAC that's already drifting is the move that takes a brand from 'growing' to 'growing into the red.' The test is the discipline; the number is the line. Before you launch, write the safe line in the calculator and pin it - if the calculator's CAC estimate is above it, don't launch, rewrite the offer.",
      },
      {
        title: "The money trap",
        oneLiner: "The 45-day float and why a profitable brand runs out of cash.",
        body: "The float: supplier 15 days, courier 7 days, customer 45 days. For 30 of those 45 days you're funding the business out of pocket, and the P&L doesn't show it - the net row says profit, the bank account says otherwise. The fix is the 60-day sell-through timer on the batch (you only buy what you'll sell in 60 days) and the prepay structure that slows the supplier's clock. The trap is the gap; the timer is the bridge. Most founders who run out of cash at month six have profitable P&Ls - the gap is where the money went.",
      },
      {
        title: "The ₹100/hr rule",
        oneLiner: "The only input in the P&L that isn't on it: your time.",
        body: "The rule: under ₹100/hr to delegate and you're the bottleneck, delegate. Above, keep it - it's the work only you can do. The founder's time is the most expensive input in the business and the only one that doesn't appear on the P&L. The hour you spend hand-packing at ₹300/hr is the hour that wasn't spent on the decision only you can make. The rule isn't about laziness; it's about the fact that the P&L is incomplete without it. Write down your tasks by hourly value - the ones that earn the business more than ₹100/hr stay; the rest leave.",
      },
    ],
    prev: "branding",
    next: "marketing",
  },

  // ─────────────────────────── HUB 05 - MARKETING ───────────────────────────
  {
    slug: "marketing",
    folio: "HUB 05",
    title: "Marketing",
    headline: "One channel done properly beats five done lazily.",
    intro:
      "The solo brand's marketing stack is a ladder, not a portfolio: WhatsApp at the bottom (retention), UGC and micro-influencers in the middle (trust), Meta ads on top (discovery), and marketplaces only as a second channel (distribution). The order is the strategy - start at the bottom, because the bottom is the only rung that compounds. Every other rung is a leak you can plug; the bottom is the asset.",
    // TODO: deepen - sections under ~150 words
    playbook: [
      {
        heading: "The channel ladder",
        body: "Four rungs, in order: WhatsApp list (retention - the asset), UGC & micro-influencers (trust - the proof), Meta ads (discovery - the reach), marketplaces (distribution - the volume). Most solo brands start at the top and wonder why the CAC won't come down. The ladder is climbed from the bottom, because the bottom is the only rung that's yours.",
      },
      {
        heading: "The WhatsApp list is your real product",
        body: "The list is the asset: 1,900 people who've bought from you, who've answered the welcome question, and who'll open the launch message. Three content types, in ratio: value (60% - the tip, the how-to, the story), offer (30% - the launch, the restock, the bundle), and the ask (10% - the UGC prompt, the review, the referral). The list that sends only offers is a list that unsubscribes.",
      },
      {
        heading: "UGC that converts",
        body: "The unboxing card is the UGC engine: one line that asks for a story of the morning chai, not a five-star. At 20 orders a week, one UGC post a month is the floor; three clips per post (the unbox, the use, the result) is the system. The customer's photo is the ad - it costs the customer two minutes and it costs you nothing, and it converts at 3× the rate of the brand's own creative because it's from someone the customer knows.",
      },
      {
        heading: "The 30-day content loop",
        body: "Capture UGC → edit three clips → post → reply to every comment → capture again. The loop is 30 days, three clips a week, one capture prompt a month. The reply is the retention signal - the comment section is where the next buyer is decided. The loop that skips the reply is the loop that stops compounding: the customer who got the reply is the customer who comes back.",
      },
      {
        heading: "When micro-influencers work",
        body: "The shape: 2,000–50,000 followers, one product-in-hand post, a flat fee of ₹5,000–25,000, never a percentage of sales. The percentage deal is the one that turns the influencer into a variable cost on a fixed-margin product. The flat fee, paid on post, is the one that keeps the relationship clean: they make the post, you make the product, the number is the number. Above 50,000 followers, the CPM stops working for a solo brand - the audience is too wide, the trust is too thin.",
      },
    ],
    pullQuote:
      "The list is the asset. Everything else is a leak you can plug.",
    quickWins: [
      "Start the WhatsApp list on day one of the soft launch - the first 100 is the cheapest customer acquisition you'll ever get.",
      "Print the UGC card into the unboxing: one line, one ask, the story of the morning chai.",
      "Run the 30-day loop: three clips a week, every reply answered, one capture prompt a month.",
    ],
    visuals: [
      {
        type: "ladder",
        title: "The channel ladder",
        rungs: [
          { label: "Marketplaces", sub: "Distribution - the volume", start: false },
          { label: "Meta ads", sub: "Discovery - the reach", start: false },
          { label: "UGC & micro-influencers", sub: "Trust - the proof", start: false },
          { label: "WhatsApp list", sub: "Retention - the asset", start: true },
        ],
      },
      {
        type: "loop",
        title: "The 30-day content loop",
        steps: ["Capture UGC", "Edit 3 clips", "Post", "Reply", "Capture"],
      },
    ],
    guides: [
      {
        title: "The WhatsApp list",
        oneLiner: "The 60/30/10 ratio and the two-field welcome that earns it.",
        body: "The list, in numbers: 60% value (the tip, the how-to, the story the product is a part of), 30% offer (the launch, the restock, the bundle - the ask, not the shout), 10% the UGC prompt and the review ask. The two-field welcome (name, what they bought) is the retention signal that doubles the list's value per buyer - the customer who answered the question is the customer who comes back. The list that sends only offers is the list that unsubscribes by month three. Start the list on day one of the soft launch - the first 100 is the cheapest customer acquisition you'll ever get.",
      },
      {
        title: "The 30-day content system",
        oneLiner: "Three clips a week, one capture prompt a month, every reply answered.",
        body: "The system: capture (the UGC card, the unboxing, the morning chai) → edit three clips (the unbox, the use, the result - 15 seconds each, no voiceover, the caption does the talking) → post (three a week, the same light, the same crop) → reply (every comment, the retention signal) → capture again. The loop is 30 days. The brand that skips the reply is the brand that stops compounding: the customer who got the reply is the customer who orders the second time. Reply to every comment - the algorithm rewards the brand that replies, and the customer who sees their comment answered is the customer who comes back.",
      },
      {
        title: "Micro-influencers: when they work",
        oneLiner: "The 2,000–50,000 shape, the flat fee, the post that costs nothing to make.",
        body: "The shape: 2,000–50,000 followers (the trust is in the number, not the reach), one product-in-hand post (the unbox, the use, the result - the customer's photo, not the brand's), a flat fee of INR 5,000–25,000 paid on post. The percentage deal is the one that turns the influencer into a variable cost on a fixed-margin product - the flat fee keeps the relationship clean: they make the post, you make the product, the number is the number. Above 50,000 followers, the CPM stops working for a solo brand: the audience is too wide, the trust is too thin.",
      },
    ],
    prev: "economics",
    next: "automation",
  },

  // ─────────────────────────── HUB 06 - AUTOMATION ───────────────────────────
  {
    slug: "automation",
    folio: "HUB 06",
    title: "Automation",
    headline: "Automate the boring, never the taste.",
    intro:
      "The solo founder's automation stack is six flows, not a dashboard: order to label, dispatch confirm, return, review ask, the weekly P&L snapshot, and the stock reorder alert. Each one pays for itself in hours, not rupees. The discipline is the matrix: boring and repetitive gets automated, taste and customer-facing stays human. The brand that automates the taste is the brand that sounds like a machine; the brand that automates the boring is the brand that has its evenings back.",
    // TODO: deepen - sections under ~150 words
    playbook: [
      {
        heading: "The automate-or-not matrix",
        body: "Four quadrants, two questions: is it boring? is it repetitive? Boring and repetitive - automate now (the order sync, the dispatch confirm, the return flow). Taste and customer-facing - keep human (the first reply, the creative direction, the kill decision). The other two quadrants are the ones that get thought about: boring but one-off (the FSSAI filing - the paperwork, not the judgment), and taste but repetitive (the content calendar - the template is automated, the taste is human).",
      },
      {
        heading: "The six flows worth building",
        body: "In order of payback: (1) order → Shiprocket label, (2) WhatsApp dispatch confirm, (3) return → refund request, (4) weekly P&L snapshot into the calculator, (5) the review-ask to the happy customer, (6) the stock reorder alert at 2× lead time. Each flow is one Make scenario; the six together are the ops runbook the 90-day timeline's soft-launch exit criteria is built around. Build them in order; the first three pay for the subscription in week one.",
      },
      {
        heading: "The fulfilment automations that pay for themselves",
        body: "The three that matter: order sync (the label prints without you touching it - 20 minutes a day saved, the courier's clock starts earlier), the dispatch confirm (the WhatsApp message that cuts the 'where's my order' DM by 30%), and the return flow (the refund request that moves the return from a 3-day email thread to a same-day resolution). The three together are the ops runbook: the customer who gets the dispatch confirm is the customer who doesn't DM, and the customer who gets the same-day refund is the customer who comes back.",
      },
      {
        heading: "The flows that don't annoy",
        body: "The welcome flow is the one that earns the list: two fields, one line about the product, one question that seeds the next review. The dispatch confirm is the one that cuts support. The review-ask is the one that's timed to day three (the product's been used, the story's fresh). The flow that annoys is the one that asks before the customer's ready - the timing is the design, not the copy. The copy that's polite is the copy that's on time.",
      },
      {
        heading: "What NOT to automate",
        body: "The first reply to a returning customer (the human who reads the return note is the one who catches the failure mode), the creative direction (the taste is the brand, not the template), and the kill decision (the 60-day rule is a judgment, not a trigger). The flow that quietly breaks is the one that runs for three months and then runs the wrong thing - the weekly P&L snapshot that's comparing the real numbers to the plan is the one that catches the drift; the one that's comparing the plan to the plan is the one that's been wrong for a quarter. The automation that watches the automation is the flow worth building.",
      },
    ],
    pullQuote:
      "The automation that watches the automation is the flow worth building.",
    quickWins: [
      "Build the three fulfilment flows first - order sync, dispatch confirm, return - they pay for the Make subscription in week one.",
      "Time the review-ask to day three, not day one: the product's been used, the story's fresh.",
      "Add the weekly P&L snapshot that compares the real numbers to the plan - the drift is where the business dies quietly.",
    ],
    visuals: [
      {
        type: "matrix",
        title: "The automate-or-not matrix",
        xLabel: "Boring → Taste",
        yLabel: "Repetitive → One-off",
        quadrants: [
          { label: "Automate now", verdict: "Boring + repetitive", example: "Order → label → dispatch confirm" },
          { label: "Keep human", verdict: "Taste + customer-facing", example: "The first reply to a returning customer" },
          { label: "Systematize", verdict: "Taste + repetitive", example: "The content calendar: template automated, taste human" },
          { label: "Semi-automate", verdict: "Boring + one-off", example: "The FSSAI filing: paperwork automated, judgment human" },
        ],
      },
      {
        type: "rows",
        title: "The six flows worth building",
        rows: [
          { label: "Order → Shiprocket label", tag: "20 min/day saved" },
          { label: "WhatsApp dispatch confirm", tag: "Cuts 'where's my order' ~30%" },
          { label: "Return → refund request", tag: "Same-day resolution" },
          { label: "Weekly P&L snapshot", tag: "5 min/week, catches the drift" },
          { label: "Review-ask (day 3)", tag: "+2–3 UGC/month" },
          { label: "Stock reorder at 2× lead time", tag: "No stockout weeks" },
        ],
      },
    ],
    guides: [
      {
        title: "The six flows, in order",
        oneLiner: "The build sequence and the payback that justifies each one.",
        body: "The order: (1) order → Shiprocket label (the courier's clock starts 20 minutes earlier, one click instead of five fields), (2) WhatsApp dispatch confirm (the 'where's my order' DM drops 30% - the message is 40 words, the relief is the customer's, not yours), (3) return → refund request (the 3-day email thread becomes a same-day resolution in a Google Form, and the pattern tells you whether it's the product, the packaging, or the courier), (4) the weekly P&L snapshot into the calculator (the drift is where the business dies quietly - the spreadsheet that doesn't exist is the spreadsheet that lets the numbers lie), (5) the review-ask at day three (the story's fresh, the UGC compounds, the ask is the natural next word), (6) the stock reorder alert at 2× lead time (the stockout week is the one that costs the repeat customer - the reorder at 2× is the one that costs zero stockouts). The first three pay for the Make subscription in week one; the last three are the ops runbook the soft-launch exit criteria is built around.",
      },
      {
        title: "The flows that don't annoy",
        oneLiner: "The timing is the design, not the copy.",
        // TODO: deepen
        body: "The three that earn the list: the welcome flow (two fields, one line about the product, one question that seeds the next review - the customer who answered the question is the customer who comes back), the dispatch confirm (the message that cuts support, not the one that sells), and the review-ask timed to day three (the product's been used, the story's fresh, the ask is the natural next word). The flow that annoys is the one that asks before the customer's ready - the timing is the design. The copy that's polite is the copy that's on time.",
      },
      {
        title: "What NOT to automate",
        oneLiner: "The three that stay human, and the flow that watches the automation.",
        // TODO: deepen
        body: "The three that stay human: the first reply to a returning customer (the human who reads the return note is the one who catches the failure mode the sample gate missed), the creative direction (the taste is the brand, not the template - the Canva file is the system, not the voice), and the kill decision (the 60-day rule is a judgment, not a trigger - the number is the input, the call is the human's). And the one flow that's worth building for the sake of the others: the weekly P&L snapshot that compares the real numbers to the plan. The automation that watches the automation is the flow that catches the drift before it's a quarter old.",
      },
    ],
    prev: "marketing",
    next: "product",
  },
];
