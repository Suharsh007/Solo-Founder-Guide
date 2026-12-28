// §8 / §9.1 - the 6 topic hubs. DiagramSpec is the data contract that
// ui/Diagram.tsx renders generically: type + nodes/flow.
// Voice rules: plain words, short lines, specific numbers. No maxims.
// No crammed lists. The lesson lands, the slogan doesn't.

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
  headline: string;
  intro: string;
  playbook: { heading: string; body: string }[];
  quickWins: string[];
  visuals: DiagramSpec[];
  guides: { title: string; body: string }[];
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
      "Most solo founders pick what they love and hope the market agrees. Start the other way. First ask what one person can actually ship. Then ask what sells.\n\nThe product choice is most of the business. Get it wrong and marketing won't save it.",
    playbook: [
      {
        heading: "Five checks, not five wishes",
        body: "Ask each idea five things.\n\nCan a courier ship it cheap?\nDoes it sit on a shelf for months without spoiling?\nWill people return it?\nWill they buy it again?\nDo you keep 50% or more after costs?\n\nChai mix passes four. Custom t-shirts fail the repeat test. Glassware fails returns. It breaks in transit, and you pay for every break.\n\nThree passes: make a sample. Four or more: order stock.",
      },
      {
        heading: "Repeat beats one-time",
        body: "A one-time product pays you once. The line goes flat by month three. Fixed costs don't.\n\nA repeat product builds. If 30% of buyers come back in month two, the third order is nearly free. You paid the acquisition cost on the first one.\n\nModel the repeat version, not the first sale.",
      },
      {
        heading: "Price from day one",
        body: "Set the price at 2.5 to 3 times the landed cost. Before the first order ships.\n\nA cost base of ₹120 wants an AOV of ₹350-390, not a ₹199 entry price. The entry price is the one you don't recover. Customers remember the first price, and every rupee you add later costs you customers.",
      },
      {
        heading: "Kill a product fast",
        body: "Write the kill date on day one. Sixty days to target sell-through. Say, 40% of a 200-unit batch.\n\nUnder the line by day 60, reprice down a tier or pull it. Not 'give it another month.'\n\nEvery month of dead stock is money that can't fund the next idea.",
      },
      {
        heading: "You are the QA",
        body: "One person can be the whole check. You taste every batch. You pack every box. You read every return note.\n\nA five-person team can't do that. That's the edge.\n\nThe product that survives in your hands will survive in theirs. It just takes the humility to keep checking.",
      },
    ],
    quickWins: [
      "Screen 20 ideas in one evening. Only the three-check survivors make the list.",
      "Before ordering, do the repeat math: 30% come back in month two, what does it cover?",
      "Write the kill date now: 60 days, 40% sold, or reprice.",
    ],
    visuals: [
      {
        type: "rings",
        title: "The five checks",
        rings: [
          "Light & shippable",
          "Long shelf-life",
          "Low returns",
          "Repeat purchase",
          "50%+ gross margin",
        ],
        caption: "Three checks: make a sample. Four or more: order stock.",
      },
      {
        type: "lines",
        title: "Repeat vs one-time revenue, 12 months",
        series: [
          { label: "One-time product", points: [1, 1.4, 0.4, 0.3, 0.3, 0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2] },
          { label: "Repeat product", points: [0.4, 0.8, 1.3, 1.8, 2.4, 3, 3.6, 4.2, 4.8, 5.4, 6, 6.6] },
        ],
        caption: "One-time spikes, then flatlines. Repeat keeps going. By month twelve it's five times the one-time line.",
      },
    ],
    guides: [
      {
        title: "Validating without inventory",
        body: "Before a batch exists, sell it first. Send a one-paragraph offer to 200 people you know. A 40% deposit. Delivery in three weeks.\n\nTwenty paid preorders at ₹350 is the cheapest market research there is. It costs time, not money. Fewer than ten, and the price or the offer is wrong, not the product.\n\nWrite down every response. The pushback tells you more than the purchases. The founders who skipped this step are the ones sitting on 800 units of 'the good one' by month four.",
      },
      {
        title: "The repeat-purchase question",
        body: "For each idea, ask one thing: what makes this person come back in 30 days?\n\nIf the answer is nothing, it's a gifting product. You can sell it. It's not a business.\n\nChai, coffee, skincare, stationery: the answer is built in. Apparel and decor: you have to earn it, with a new season, a new colour, a new hook. Know which one you're in before you buy stock.\n\nThe repeat number moves the calculator too. A 30% repeat in month two flips the model from buying customers to keeping them. Keeping costs less, and it doesn't go up.",
      },
      {
        title: "Killing a product fast",
        body: "Day 60. Under 40% of the batch sold. Three exits, in order.\n\nReprice down one tier. Never up, in the first 90 days.\nBundle it with a fast mover. It carries the slow one.\nLiquidate at 60% of cost on a marketplace.\n\nThe exit isn't the failure. The money you get back is what funds the next idea.\n\nWrite the kill date in the launch plan, not in a panic email on day 45.",
      },
    ],
    next: "sourcing",
  },

  // ─────────────────────────── HUB 02 - SOURCING (reference) ───────────────────────────
  {
    slug: "sourcing",
    folio: "HUB 02",
    title: "Sourcing",
    headline: "The supplier is most of the product.",
    intro:
      "Not the idea. Not the label. Not the campaign. The person on the other end of the PO, who makes the thing.\n\nEvery number that differs from a competitor who 'sourced better' was decided in that relationship, not on the ad dashboard. This hub is the full working: clusters, the MOQ script, sample gates, the first-batch rule, white-label math, and the real cost of stock you haven't sold yet.",
    playbook: [
      {
        heading: "Clusters beat cities",
        body: "Manufacturing in India happens in clusters, not metros.\n\nTiruppur does a large share of the world's knitwear. 300-500-unit minimums per colourway are the norm there, and a fabric-to-finished-garment walk fits in one afternoon.\n\nSurat: synthetic fabric, home textiles, ready-made. Kutch: handicraft, block print, the work that can't be made anywhere else. Kerala: ayurveda and natural cosmetics. Nashik to Mumbai: food and beverage. Rajasthan: home decor and jewellery.\n\nPick the cluster, not the category. Forty percent of sourcing time is distance. A cluster puts the fabric, the cut, the stitch, and the print within a 40-minute drive of each other.",
      },
      {
        heading: "MOQs are prices, not laws",
        body: "Suppliers quote an opening number. Not the price.\n\nTell them you're expecting to sell 1,200 units over six months. This is batch one of four.\nOffer to prepay 50%.\nKeep it to three colourways, not ten.\n\nDo all three and 500 usually comes down to 250-300.\n\nOne thing to hold: never pay the full advance on a first batch. 50/50, with 10% held until the batch passes QC.",
      },
      {
        heading: "The sample is a gate",
        body: "Three samples. Each with a written gate.\n\nPre-production: check the spec line by line. Fabric weight, measurement tolerance, colour against the physical swatch you hold, not a photo.\n\nProduction: the actual fabric from the actual bulk lot, sewn on the actual line.\n\nBulk: released only after the production sample passes.\n\nIf you don't write the gate before the sample ships, you haven't written a QC plan. You've written a hope. The difference between 'feels right' and 'within tolerance' is ten rupees, and it's the whole first-batch risk.",
      },
      {
        heading: "The first-batch rule",
        body: "200 to 500 units. Two to four weeks of sell-through. Nothing more.\n\nThe first batch is what you pay to learn. It teaches you the real dispatch weight, which moves your courier rate. It teaches you the real packaging failure, which the unboxing photos will show you. It teaches you the real return rate, which the calculator is waiting for.\n\nA batch that covers six months isn't a first batch. It's a plan. And the month when it's wrong is the month you can't buy your way out of it.",
      },
      {
        heading: "When to skip the manufacturer",
        body: "White-label is the quiet move: rent the plant, own the label.\n\nFor food, an FSSAI-registered kitchen makes your chai mix or spice blend to spec. For ayurveda-adjacent skincare, a GMP-certified plant does the formulation and your brand sits on top. For stationery, a D2C-focused printer does the whole run.\n\nWhite-label is right when the margin difference is under 15% and your edge is taste and copy, not formula.\n\nThe moment the formula is your edge. The blend you can defend. Then you in-source, and you bring the written QC plan with you.",
      },
      {
        heading: "Compliance is a sourcing decision",
        body: "The licence you need is decided by what you make, not what you sell.\n\nFSSAI basic for food: state level, a few thousand rupees a year. AYUSH registration for ayurveda-adjacent claims. The Textile Labelling Act for anything with fibre content. GST the moment you cross the threshold, which for a moving business is faster than you think.\n\nBudget the paperwork as a line in the sourcing cost, not a surprise. FSSAI alone takes six to ten weeks, and it has to be done before the batch ships, not after the first customer asks.",
      },
      {
        heading: "The real cost of stock",
        body: "Landed cost is not the cost of the unit.\n\nAdd the freight to your warehouse. ₹30-60 a kilo for a consolidated LCL, more for express. Add the packaging, ₹15-40. Add the 8% return reserve the calculator models. And add the one everyone forgets: the money sitting in the batch.\n\n300 units at ₹120 landed is ₹36,000, locked for six to ten weeks between dispatch and the last sale.\n\nThat's the real reason the first batch is small. A batch you can't afford to be wrong on is a batch that's too big.",
      },
      {
        heading: "The supplier you don't have yet",
        body: "One qualified backup for every critical input. Before you need it.\n\nThe Kaya Daily in the case studies survived three supplier failures in eight weeks. Because the sample-to-bulk pipeline was the brand, not the hero.\n\nA backup isn't a second source of the same goods. It's the same spec, a different plant, checked against your QC gate.\n\nKeep the gate written. Then a supplier failure is an hour, not a quarter.",
      },
      {
        heading: "Put the real numbers back",
        body: "The sourcing number that matters is the one that moves the model: landed cost per unit, the packaging cost, the return rate you'll actually see.\n\nPull the first-batch numbers back into the calculator at day 60. Compare them with the green you planned for.\n\nIf the batch moved the model into red, the next batch is a different size, a different price, or a different product. That's the loop the 90-day timeline's Proof exit is built around.",
      },
    ],
    quickWins: [
      "Call the cluster, not the trade-fair catalogue. A 200-unit quote in hand beats a 10,000-unit quote by phone.",
      "Run the MOQ script: six-month forecast, 50% prepay, three colourways, a reorder date.",
      "Write the sample gate before the sample ships: spec, tolerance, colour against the swatch.",
    ],
    visuals: [
      {
        type: "map",
        title: "Supplier map of India",
        dots: [
          { name: "Tiruppur", note: "Knits - 300-500 unit MOQs", x: 52, y: 68 },
          { name: "Surat", note: "Fabrics, home textiles", x: 30, y: 44 },
          { name: "Kutch", note: "Handicrafts, block print", x: 22, y: 38 },
          { name: "Kerala", note: "Ayurveda, natural cosmetics", x: 44, y: 80 },
          { name: "Rajasthan", note: "Home decor, jewellery", x: 38, y: 28 },
          { name: "Nashik / Mumbai", note: "Food & beverage", x: 30, y: 52 },
        ],
      },
      {
        type: "flow",
        title: "Sample to QC to bulk",
        steps: [
          { label: "Pre-production sample", gate: "Spec sheet, 100% check" },
          { label: "Production sample", gate: "Actual bulk fabric, actual line" },
          { label: "QC gate", gate: "Tolerances in writing, swatch in hand" },
          { label: "Bulk release", gate: "10% held to QC pass" },
        ],
        caption: "No next step until the gate passes. Hold there.",
      },
    ],
    guides: [
      {
        title: "The MOQ negotiation script",
        body: "Tell the supplier four things, in order.\n\n'Over the next six months I expect to sell 1,200 units. This is batch one of four.' The volume promise buys the smaller first.\n'I'll prepay 50% on dispatch.' Prepay is the currency that buys MOQ flexibility.\n'Can we run three colourways, not ten?' Fewer SKUs means fewer minimums per unit.\n'If batch one sells in eight weeks, batch two is 800 units, same spec.' The reorder promise is what actually moves the number.\n\nClose with the date. Not the hope.",
      },
      {
        title: "QC that isn't theatre",
        body: "Batch one gets a 100% check. You're buying the data, not saving the hour. Every measurement, every swatch, every stitch count, against the written spec.\n\nAfter batch one, move to AQL 2.5 sampling. A 50-unit batch draws 12. A 300-unit batch draws 32. Hold 10% of payment to the pass.\n\nThe checklist that looks good in a folder is theatre. The written tolerance that decides the pass before the batch ships is QC. 'Feels right' is not a QC result.",
      },
      {
        title: "When to skip the manufacturer",
        body: "The rule: white-label when the margin difference is under 15% and your edge is taste and copy.\n\nFor food, an FSSAI kitchen makes the chai mix to spec. For ayurveda-adjacent skincare, a GMP plant does the formulation. For stationery, a D2C printer does the whole run.\n\nThe moment the formula is your edge. A blend you can defend, a process you can't hand off. In-source, with the written QC plan.\n\nThe label is always yours. The plant is a line in the unit cost.",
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
    headline: "Write the one sentence before you spend on ads.",
    intro:
      "Before the first ad, a solo brand has one job. One sentence that tells a stranger what you are, for whom, and why you're the one.\n\nThe packaging, the photos, the ad creative: all of that is the sentence made physical. Get the sentence right and a small budget works. Get it wrong and no budget is large enough.",
    playbook: [
      {
        heading: "The one-line positioning",
        body: "For [person], who [pain], [brand] is the [category] that [difference].\n\nThe chai mix version: 'For people who drink chai every morning, Chai Cup is the home-baked mix that actually tastes like the one at home.'\n\nOne line. Not a tagline. A decision. Every asset that comes after is judged against it.",
      },
      {
        heading: "A name that survives",
        body: "Four checks.\n\nGoogle it. No competitor owning the top result.\nSay it in a WhatsApp voice note. It should fit.\nIs the .in available?\nCan a stranger repeat it over a phone line?\n\nThe name is the first unboxing. The customer types it before they open the box. A name that fails the first check is a paid-ad tax for the life of the brand.",
      },
      {
        heading: "The ₹5,000 packaging",
        body: "Three pieces.\n\nThe label: product, batch, FSSAI number. ₹1,500. This is the law.\nThe unboxing moment: tissue, a thank-you card that asks for one story of the morning chai. ₹2,000. This is the marketing.\nThe box: print, not sticker. ₹1,500. This is the brand.\n\nOrder all three as one purchase order. The piece that ships last breaks the unboxing.",
      },
      {
        heading: "A photo system you can run alone",
        body: "One light. A ring light, or a north-facing window.\nA white sheet, not a backdrop. Cheaper, and it reads cleaner.\n\nThree shots per SKU:\nThe hero. Product, no props.\nThe context. The product in the moment it's used: the cup on the desk, the jar on the counter.\nThe detail. Label, texture, batch code.\n\nShoot on a phone. Crop in Canva. The customer who sees the same light and the same angle across ten posts is the customer who trusts the product.",
      },
      {
        heading: "Category or disruptor. Pick one.",
        body: "'We're not X, we're the Y that Z' is one decision, not both.\n\nPick the category you own: chai mix, desk stationery. State the difference: home-baked, not factory.\n\nThe disruptor move. 'We're not a tea brand, we're a morning ritual.' It spends the same budget on an abstraction the customer has to decode twice.\n\nOne category. One difference. One sentence.",
      },
    ],
    quickWins: [
      "Write the one-line positioning today. Every post and ad gets judged against it.",
      "Run the name through the four checks before you pay for print.",
      "Order the label, card, and box as one PO, so the pieces ship together.",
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
        title: "The ₹5,000 packaging",
        tiers: [
          { label: "Label", value: "Product, batch, FSSAI - ₹1,500. The law." },
          { label: "Unboxing moment", value: "Tissue + a thank-you card that asks for the morning chai story - ₹2,000. The marketing." },
          { label: "Box", value: "Print, not sticker - ₹1,500. The brand." },
        ],
      },
    ],
    guides: [
      {
        title: "The ₹5,000 packaging",
        body: "The three pieces, in what each one buys.\n\nThe label is the law: product, batch, FSSAI number. ₹1,500 for 500 units.\nThe unboxing moment is the marketing: tissue, a card that asks for one story of the morning chai. ₹2,000.\nThe box is the brand: print, not sticker, so the outside is the first thing the customer sees. ₹1,500.\n\nOrder all three as one purchase order. The piece that ships last is the one that breaks the unboxing, and the broken unboxing is the one that doesn't get the post.\n\nKeep the batch number visible on the label. In a stranger's post, it's the only proof this is your product.",
      },
      {
        title: "The photo system",
        body: "The setup: a ring light or a north-facing window. A white sheet, not a backdrop. It's cheaper, and it reads cleaner.\n\nThree shots per SKU:\nThe hero, no props.\nThe context. The cup on the desk, the jar on the counter.\nThe detail. Label, texture, batch code.\n\nPhone at 4K. Crop in Canva: 4:5 for feed, 1:1 for stories.\n\nSame light, same angle, same crop, across ten posts, is what the customer reads as 'trust'. A setup like that runs for 18 months without reshoots. A one-off means you shoot again every launch.",
      },
      {
        title: "Pick one: category or disruptor",
        body: "The move: 'We're not X, we're the Y that Z.' The budget is the same either way. What changes is how many times the customer has to decode you.\n\nThe category version. 'Chai Cup is the home-baked chai mix that actually tastes like the one at home.' One decode: what you are, who it's for, why you.\n\nThe disruptor version. 'We're not a tea brand, we're a morning ritual.' Two decodes: what a ritual is, and why you get to sell it.\n\nWrite the sentence before the first ad, not after the third launch.",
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
      "The whole business fits in a seven-row P&L that one person can read in an hour.\n\nMost founders don't read it. They read the ad dashboard, the Instagram analytics, the courier tracking page. And they miss the only number that says whether the business is alive.\n\nThis hub: the seven rows, the ad math before you spend, the cash trap that takes out brands that look profitable, and the ₹100-per-hour rule for your own time.",
    playbook: [
      {
        heading: "Reading your own P&L",
        body: "Seven rows, monthly: revenue, cost of goods, fulfilment, CAC, returns, fixed costs, net.\n\nThe net row is the only one that matters. The other six are what you move.\n\nRead it every month, in the calculator, not in a spreadsheet that drifts from the real numbers. The calculator is the P&L, and the P&L is the business.",
      },
      {
        heading: "Ad math before you spend",
        body: "The safe line: your contribution (AOV minus cost of goods minus fulfilment), times 0.7. That's the most you can pay to acquire a customer and still live while you scale.\n\nAbove it, every rupee of ad spend is buying a customer you can't profitably serve.\n\nThe calculator prints the safe line for you. The work is staying at or under it. The 70% headroom is the buffer for the month the CAC drifts.",
      },
      {
        heading: "The money trap",
        body: "You pay the supplier in 15 days. The courier in 7. The customer in 45.\n\nFor 30 of those 45 days you're funding the business out of your pocket. The P&L doesn't show it. The net row says profit, the bank account says otherwise.\n\nThe fix: the 60-day sell-through timer on the batch, and a prepay structure that keeps the supplier's clock slower than the customer's.",
      },
      {
        heading: "The ₹100-per-hour rule",
        body: "If a task costs under ₹100 an hour to hand off and you're the bottleneck, hand it off. Above that, keep it. It's the work only you can do.\n\nYour time is the most expensive input in the business and the only one that isn't on the P&L. The hour you spend hand-packing at ₹300 an hour is the hour that wasn't spent on the decision only you can make.",
      },
      {
        heading: "The four weekly numbers",
        body: "Profit per order. The model is alive.\nCAC against the safe line. The ads aren't bleeding.\nWeeks of inventory. The cash isn't sitting.\nRepeat rate. The list is doing the work.\n\nFour numbers. One hour a week. In the calculator. The brand that checks the four numbers outlives the brand that watches the dashboard.",
      },
    ],
    quickWins: [
      "Run the calculator every month with the real numbers, not the plan. That's where drift lives.",
      "Write the safe CAC line somewhere you'll see it. Don't spend past it for two weeks running.",
      "Map your float: supplier 15 days, courier 7, customer 45. That gap is your working capital.",
    ],
    visuals: [
      {
        type: "waterfall",
        title: "The per-order waterfall",
        caption:
          "This is what the calculator does: your AOV, cut up into costs, and the thin slice that's yours.",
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
        body: "The safe line: contribution times 0.7.\n\nThe 30-day test: run the ad for 30 days at the safe CAC. If the blended CAC comes in above the line for two weeks running, the creative or the offer is wrong, not the budget.\n\nScaling the budget on a CAC that's already drifting is how 'growing' becomes 'growing into the red.'\n\nWrite the safe line into the calculator before you launch. If the estimate is above it, don't launch. Rewrite the offer.",
      },
      {
        title: "The money trap",
        body: "The float: supplier 15 days, courier 7, customer 45. For 30 of those days you're funding the business out of pocket. The P&L doesn't show it.\n\nThe fix is the 60-day timer on the batch. You only buy what you'll sell in 60 days. And the prepay structure slows the supplier's clock.\n\nMost founders who run out of cash in month six have profitable P&Ls. The gap is where the money went.",
      },
      {
        title: "The ₹100-per-hour rule",
        body: "Under ₹100 an hour to delegate and you're the bottleneck, delegate. Above, keep it. It's the work only you can do.\n\nYour time is the most expensive input in the business and the only one that isn't on the P&L. The hour you spend hand-packing at ₹300 an hour is the hour that wasn't spent on the call only you can make.\n\nList your tasks with an hourly value. Anything that earns the business more than ₹100 an hour stays. The rest goes.",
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
    headline: "Work one channel before you add the next.",
    intro:
      "The marketing setup for a solo brand is a ladder, not a portfolio.\n\nWhatsApp at the bottom. It's the retention. UGC and micro-influencers in the middle. Trust. Meta ads on top. Discovery. Marketplaces only as a second channel. Volume.\n\nClimb from the bottom. It's the only rung that's yours. Everything above it is a leak you can plug. The list is the thing you keep.",
    playbook: [
      {
        heading: "The channel ladder",
        body: "Four rungs, in order.\n\nWhatsApp list. Retention.\nUGC and micro-influencers. Trust.\nMeta ads. Discovery.\nMarketplaces. Volume.\n\nMost solo brands start at the top and wonder why the CAC won't come down. Start at the bottom. It's the only rung that's yours.",
      },
      {
        heading: "The WhatsApp list is the real product",
        body: "You'll have a WhatsApp list before you have a customer base. It's the one channel you own.\n\n1,900 people who've bought from you. Who answered the welcome question. Who'll open the launch message.\n\nKeep it to three kinds of message.\n\nTeach or entertain: 60%. One tip. One story.\nOffer something: 30%. A restock. A bundle.\nAsk: 10%. A review. A repost.\n\nA list that only sells dies in three months. People stay where they're useful.",
      },
      {
        heading: "UGC that converts",
        body: "The unboxing card is where UGC comes from. One line. Ask for a story of the morning chai, not a five-star.\n\nAt 20 orders a week, one UGC post a month is the floor. Three clips per post is the system: the unbox, the use, the result.\n\nThe customer's photo is the ad. It costs them two minutes and you nothing, and it converts three times better than your own creative. Because it's from someone the customer knows.",
      },
      {
        heading: "The 30-day loop",
        body: "Capture UGC. Edit three clips. Post. Reply to every comment. Capture again.\n\nThirty days. Three clips a week. One capture prompt a month.\n\nThe reply is the retention signal. The comment section is where the next buyer gets decided. A loop that skips the reply stops building. The customer who got the answer is the customer who comes back.",
      },
      {
        heading: "When micro-influencers work",
        body: "The shape: 2,000 to 50,000 followers. One product-in-hand post. A flat fee of ₹5,000-25,000, paid when the post goes up.\n\nNever a percentage of sales. The percentage deal turns the influencer into a variable cost on a fixed-margin product. The flat fee keeps it clean: they make the post, you make the product, the number is the number.\n\nAbove 50,000 followers the CPM stops working for a solo brand. The audience is too wide, the trust is too thin.",
      },
    ],
    quickWins: [
      "Start the WhatsApp list on day one of the soft launch. The first 100 is the cheapest customers you'll ever get.",
      "Print one line into the unboxing: ask for the story of the morning chai.",
      "Run the 30-day loop: three clips a week, every reply answered, one capture prompt a month.",
    ],
    visuals: [
      {
        type: "ladder",
        title: "The channel ladder",
        rungs: [
          { label: "Marketplaces", sub: "Volume - the second channel", start: false },
          { label: "Meta ads", sub: "Discovery - the reach", start: false },
          { label: "UGC & micro-influencers", sub: "Trust - the proof", start: false },
          { label: "WhatsApp list", sub: "Retention - the one you own", start: true },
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
        body: "You'll have a WhatsApp list before you have a customer base. It's the one channel you own.\n\nKeep it to three kinds of message.\n\n60% teach or entertain. One tip, one story.\n30% offer something. A restock, a bundle.\n10% ask. For a review, a repost.\n\nThe two-field welcome is what earns it: their name, and what they bought. The customer who answered the question is the customer who comes back.\n\nStart on day one of the soft launch. The first 100 is the cheapest customers you'll ever get. A list that only sells to you dies in three months.",
      },
      {
        title: "The 30-day content system",
        body: "The loop runs on thirty days.\n\nCapture: the UGC card, the unboxing, the morning chai.\nEdit three clips: the unbox, the use, the result. 15 seconds each. No voiceover. The caption does the talking.\nPost: three a week, same light, same crop.\nReply: every comment. The retention signal.\nCapture again.\n\nThe brand that skips the reply stops building. The customer who sees their comment answered is the customer who orders the second time.",
      },
      {
        title: "Micro-influencers, when they work",
        body: "The shape: 2,000 to 50,000 followers. The trust is in the number, not the reach.\n\nOne post with the product in hand: the unbox, the use, the result. The customer's photo, not the brand's.\n\nA flat fee of ₹5,000-25,000, paid when the post goes up. Not a percentage of sales. The percentage deal turns the influencer into a variable cost on a fixed-margin product.\n\nAbove 50,000 followers the CPM stops working for a solo brand. The audience is too wide, the trust is too thin. Ask for the UGC rights: one story, one photo, one result. The brief is three sentences, not a deck.",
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
    headline: "Automate the boring work. Keep the customer-facing work.",
    intro:
      "The solo founder's automation is six flows, not a dashboard.\n\nOrder to label. Dispatch confirm. Return. Review ask. The weekly P&L snapshot. The stock reorder alert.\n\nEach one pays for itself in hours, not rupees. The test is simple: boring and repetitive gets automated, taste and customer-facing stays human. Automate the taste and the brand sounds like a machine. Automate the boring and the founder gets the evening back.",
    playbook: [
      {
        heading: "The automate-or-not test",
        body: "Two questions. Is it boring? Is it repetitive?\n\nBoring and repetitive: automate now. The order sync, the dispatch confirm, the return flow.\n\nTaste and customer-facing: keep human. The first reply, the creative direction, the kill call.\n\nThe other two get thought about. Boring but one-off: the FSSAI filing. The paperwork is automatable, the judgment isn't. Taste but repetitive: the content calendar. The template is automated, the taste is yours.",
      },
      {
        heading: "The six flows worth building",
        body: "In the order they pay back.\n\nOrder to Shiprocket label: the courier's clock starts earlier, 20 minutes a day saved.\nWhatsApp dispatch confirm: the 'where's my order' DM drops 30%.\nReturn to refund request: a three-day email thread becomes a same-day resolution.\nThe weekly P&L snapshot into the calculator: this is where drift is found.\nThe review ask at day three: the story's fresh, the UGC keeps coming.\nThe stock reorder alert at 2x lead time: no stockout week.\n\nBuild them in order. The first three pay for the Make subscription in the first week.",
      },
      {
        heading: "The fulfilment automations",
        body: "Three that matter.\n\nThe order sync: the label prints without you touching it. Twenty minutes a day, and the courier's clock starts earlier.\nThe dispatch confirm: the WhatsApp message that cuts the 'where's my order' DM by 30%.\nThe return flow: the refund request that moves a return from a three-day thread to a same-day resolution.\n\nThe customer who gets the dispatch confirm doesn't DM. The customer who gets the same-day refund comes back.",
      },
      {
        heading: "The flows that don't annoy",
        body: "The welcome flow earns the list: two fields, one line about the product, one question that seeds the next review.\n\nThe dispatch confirm cuts support. It doesn't sell.\n\nThe review ask is timed to day three. The product's been used, the story's fresh.\n\nThe flow that annoys is the one that asks before the customer's ready. Timing is the design, not the copy. Polite copy is on-time copy.",
      },
      {
        heading: "What not to automate",
        body: "Three things stay human.\n\nThe first reply to a returning customer. The person who reads the return note is the one who catches the failure the sample gate missed.\n\nThe creative direction. The taste is the brand, not the template.\n\nThe kill call. The 60-day rule is a judgment, not a trigger. The number is the input, the call is yours.\n\nAnd one flow worth building for the others: the weekly P&L snapshot, comparing the real numbers to the plan. The flow that's been comparing the plan to the plan has been wrong for a quarter. It just doesn't know yet.",
      },
    ],
    quickWins: [
      "Build the three fulfilment flows first: order sync, dispatch confirm, return. They pay for Make in week one.",
      "Time the review ask to day three, not day one. The story's fresh.",
      "Add the weekly P&L snapshot that compares the real numbers to the plan.",
    ],
    visuals: [
      {
        type: "matrix",
        title: "The automate-or-not test",
        xLabel: "Boring → Taste",
        yLabel: "Repetitive → One-off",
        quadrants: [
          { label: "Automate now", verdict: "Boring + repetitive", example: "Order → label → dispatch confirm" },
          { label: "Keep human", verdict: "Taste + customer-facing", example: "The first reply to a returning customer" },
          { label: "Semi-automate", verdict: "Taste + repetitive", example: "The content calendar: template automated, taste human" },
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
          { label: "Review-ask (day 3)", tag: "+2-3 UGC/month" },
          { label: "Stock reorder at 2x lead time", tag: "No stockout weeks" },
        ],
      },
    ],
    guides: [
      {
        title: "The six flows, in order",
        body: "Build them in the order they pay back.\n\nOrder to Shiprocket label: one click instead of five fields, and the courier's clock starts 20 minutes earlier.\nWhatsApp dispatch confirm: the 'where's my order' DM drops 30%. The message is 40 words. The relief is the customer's.\nReturn to refund request: a three-day thread becomes a same-day resolution in a form. The pattern tells you if it's the product, the packaging, or the courier.\nThe weekly P&L snapshot: the drift is where the business dies quietly.\nThe review ask at day three: the story's fresh, and the UGC keeps coming.\nThe stock reorder alert at 2x lead time: the stockout week is the one that costs the repeat customer.\n\nThe first three pay for the Make subscription in week one. The last three are the soft-launch exit criteria.",
      },
      {
        title: "The flows that don't annoy",
        body: "Three that earn the list.\n\nThe welcome flow: two fields, one line about the product, one question that seeds the next review. The customer who answered is the customer who comes back.\n\nThe dispatch confirm: the message that cuts support, not the one that sells.\n\nThe review ask, timed to day three: the product's been used, the story's fresh, the ask is the natural next word.\n\nThe flow that annoys is the one that asks before the customer's ready. Timing is the design. Polite copy is on-time copy.",
      },
      {
        title: "What not to automate",
        body: "Three stay human.\n\nThe first reply to a returning customer. The person who reads the return note catches the failure the sample gate missed.\n\nThe creative direction. The taste is the brand, not the template. The Canva file is the system, not the voice.\n\nThe kill call. The 60-day rule is a judgment, not a trigger. The number is the input, the call is yours.\n\nAnd one flow worth building for the others: the weekly P&L snapshot that compares the real numbers to the plan. It's the one that catches drift before it's a quarter old.",
      },
    ],
    prev: "marketing",
    next: "product",
  },
];
