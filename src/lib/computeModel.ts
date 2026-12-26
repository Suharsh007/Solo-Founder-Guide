// §7.1 - pure, zero UI deps. Written first, tested by hand before wiring UI.

export type Inputs = {
  aov: number;              // ₹, slider 300–5000 step 50, default 850
  grossMargin: number;      // %, slider 15–80 step 1, default 55
  fulfilment: number;       // ₹, slider 20–400 step 5, default 85
  cac: number;              // ₹, slider 0–1500 step 25, default 350
  returnRate: number;       // %, slider 0–30 step 1, default 8
  monthlyOrders: number;    // slider 10–5000 step 10, default 150
  fixedCosts: number;       // ₹, slider 0–50000 step 500, default 6000
};

export type Model = {
  cogsPerOrder: number;
  returnCostPerOrder: number;
  expectedReturnCost: number;
  profitPerOrder: number;
  monthlyRevenue: number;
  monthlyNet: number;
  netMarginPct: number;
  maxSafeCac: number;
  cacHeadroomPct: number;
  breakevenOrders: number | null;
};

export const DEFAULT_INPUTS: Inputs = {
  aov: 850,
  grossMargin: 55,
  fulfilment: 85,
  cac: 350,
  returnRate: 8,
  monthlyOrders: 150,
  fixedCosts: 6000,
};

export function computeModel(i: Inputs): Model {
  const cogsPerOrder = i.aov * (1 - i.grossMargin / 100);
  const returnCostPerOrder = cogsPerOrder + i.fulfilment + 40; // +₹40 reverse logistics
  const expectedReturnCost = returnCostPerOrder * (i.returnRate / 100);
  const profitPerOrder =
    i.aov - cogsPerOrder - i.fulfilment - i.cac - expectedReturnCost;

  const monthlyRevenue = i.aov * i.monthlyOrders;
  const monthlyNet = profitPerOrder * i.monthlyOrders - i.fixedCosts;
  const netMarginPct = monthlyRevenue > 0 ? (monthlyNet / monthlyRevenue) * 100 : 0;

  const contribution = i.aov - cogsPerOrder - i.fulfilment;
  const maxSafeCac = contribution * 0.7;
  const cacHeadroomPct =
    maxSafeCac > 0 ? ((maxSafeCac - i.cac) / maxSafeCac) * 100 : -100;

  const breakevenOrders =
    profitPerOrder > 0 ? Math.ceil(i.fixedCosts / profitPerOrder) : null;

  return {
    cogsPerOrder,
    returnCostPerOrder,
    expectedReturnCost,
    profitPerOrder,
    monthlyRevenue,
    monthlyNet,
    netMarginPct,
    maxSafeCac,
    cacHeadroomPct,
    breakevenOrders,
  };
}

// --- Deterministic verdict line (threshold-based, never freeform) ---

export type VerdictState = "loss" | "zero" | "profit";

export function verdictState(m: Model): VerdictState {
  if (m.monthlyNet < -1) return "loss";
  if (m.monthlyNet > 1) return "profit";
  return "zero";
}

export function verdict(m: Model, i: Inputs): string {
  const ppo = Math.round(m.profitPerOrder);
  const cacPctOff = Math.round(Math.abs(m.cacHeadroomPct));
  const monthly = Math.abs(Math.round(m.monthlyNet));
  const cac = Math.round(i.cac);
  const safe = Math.round(m.maxSafeCac);

  const cacBit =
    m.cacHeadroomPct >= 0
      ? `Your CAC of ₹${cac.toLocaleString("en-IN")} is ${Math.round(
          (1 - m.cacHeadroomPct / 100) * 100,
        )}% of the safe zone of ₹${safe.toLocaleString("en-IN")}.`
      : `Your CAC of ₹${cac.toLocaleString("en-IN")} is ${cacPctOff}% above the safe zone of ₹${safe.toLocaleString("en-IN")}.`;

  const state = verdictState(m);
  if (state === "loss") {
    return `Every order loses ₹${Math.abs(ppo).toLocaleString("en-IN")}. ${cacBit} At ${i.monthlyOrders.toLocaleString("en-IN")} orders/month you'd run a ₹${monthly.toLocaleString(
      "en-IN",
    )} monthly loss - raise AOV or cut CAC before ordering more stock.`;
  }
  if (state === "zero") {
    return `Every order is roughly flat at ₹${ppo.toLocaleString(
      "en-IN",
    )} after everything. ${cacBit} At ${i.monthlyOrders.toLocaleString(
      "en-IN",
    )} orders/month you're breakeven - move one lever before scaling spend.`;
  }
  const be = m.breakevenOrders?.toLocaleString("en-IN") ?? "-";
  return `Every order nets ₹${ppo.toLocaleString("en-IN")}. ${cacBit} At ${i.monthlyOrders.toLocaleString(
    "en-IN",
  )} orders/month you'd clear ₹${monthly.toLocaleString(
    "en-IN",
  )} a month - you breakeven at ${be} orders.`;
}
