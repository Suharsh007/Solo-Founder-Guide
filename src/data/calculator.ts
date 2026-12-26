import type { Inputs } from "../lib/computeModel";
import { DEFAULT_INPUTS } from "../lib/computeModel";

export type SliderDef = {
  key: keyof Inputs;
  label: string;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
};

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
const pct = (n: number) => `${n}%`;
const orders = (n: number) => Math.round(n).toLocaleString("en-IN");

// §7.2 / §5.1 - seven sliders, order matters (top→bottom in the UI).
export const SLIDERS: SliderDef[] = [
  { key: "aov", label: "Average order value", min: 300, max: 5000, step: 50, format: inr },
  { key: "grossMargin", label: "Gross margin on product", min: 15, max: 80, step: 1, format: pct },
  { key: "fulfilment", label: "Packaging + picking + dispatch", min: 20, max: 400, step: 5, format: inr },
  { key: "cac", label: "Customer acquisition cost", min: 0, max: 1500, step: 25, format: inr },
  { key: "returnRate", label: "Return & refund rate", min: 0, max: 30, step: 1, format: pct },
  { key: "monthlyOrders", label: "Monthly orders", min: 10, max: 5000, step: 10, format: orders },
  { key: "fixedCosts", label: "Fixed monthly costs", min: 0, max: 50000, step: 500, format: inr },
];

export { DEFAULT_INPUTS };
