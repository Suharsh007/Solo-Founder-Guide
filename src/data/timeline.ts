// §9.4 - 4 phases, exit criteria, 4–6 milestones each. Concrete actions,
// each linking into the site. Checkbox-style icons are decorative only.

export type Phase = {
  id: string;
  days: string;
  theme: string;
  summary: string;
  exit: string;
  milestones: { text: string; to?: string }[];
};

export const PHASES: Phase[] = [
  {
    id: "proof",
    days: "Days 1–15",
    theme: "Proof",
    summary:
      "Validate the product choice and the unit economics before you touch a rupee of inventory.",
    exit: "Exit: sample in hand + calculator in green.",
    milestones: [
      { text: "Run the solo product filter - weight, shelf life, returns, repeat purchase, margin", to: "/topics/product" },
      { text: "Model 3 price points in the calculator", to: "/calculator" },
      { text: "Identify one supplier in a known cluster", to: "/topics/sourcing" },
      { text: "Order the sample and set a QC gate", to: "/topics/sourcing" },
    ],
  },
  {
    id: "build",
    days: "Days 16–45",
    theme: "Build",
    summary:
      "One-pager of brand, packaging design, live storefront, first small stock order.",
    exit: "Exit: storefront can take a payment.",
    milestones: [
      { text: "Write the one-line positioning statement", to: "/topics/branding" },
      { text: "Design the packaging stack on a ₹5,000 budget", to: "/topics/branding" },
      { text: "Set up the storefront + Razorpay", to: "/tools" },
      { text: "Place the first small stock order against the sample", to: "/topics/sourcing" },
      { text: "Write the fulfilment runbook (dispatch, returns, packaging)", to: "/topics/automation" },
    ],
  },
  {
    id: "soft",
    days: "Days 46–75",
    theme: "Soft launch",
    summary:
      "20 friends/beta orders, WhatsApp list started, content system running, ops documented.",
    exit: "Exit: 100-person list + a repeat order received.",
    milestones: [
      { text: "Run 20 beta orders and log every friction point", to: "/topics/automation" },
      { text: "Start the WhatsApp list - this is your real product", to: "/topics/marketing" },
      { text: "Stand up the 30-day content loop (3 posts/week)", to: "/topics/marketing" },
      { text: "Automate order + fulfilment flows that pay for themselves", to: "/topics/automation" },
    ],
  },
  {
    id: "launch",
    days: "Days 76–90",
    theme: "Launch & loop",
    summary:
      "Public launch week, one controlled ad test, then a 15-day review with an explicit gate.",
    exit: "Exit: first 100 orders OR a written decision to pivot.",
    milestones: [
      { text: "Public launch week to the 100-person list", to: "/topics/marketing" },
      { text: "Run one ad test - only if CAC < max-safe", to: "/calculator" },
      { text: "Run the 15-day review: kill / pivot / press on", to: "/calculator" },
    ],
  },
];
