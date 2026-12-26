import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { computeModel, DEFAULT_INPUTS, verdict, verdictState, type Inputs } from "../../lib/computeModel";
import { inr } from "../../lib/format";
import { SLIDERS } from "../../data/calculator";
import { SliderRow } from "./SliderRow";
import { WaterfallBar } from "./WaterfallBar";
import { Counter } from "../ui/Counter";

// §7 - the flagship. `compact` = 7 sliders + 4 outputs + waterfall (Home).
// `full` adds the monthly P&L bar chart + the deterministic verdict line.
export function ProfitCalculator({ variant = "full" }: { variant?: "compact" | "full" }) {
  const [inputs, setInputs] = useState<Inputs>(DEFAULT_INPUTS);
  const model = computeModel(inputs);
  const vstate = verdictState(model);
  const reduced = useReducedMotion();

  const set = (key: keyof Inputs) => (n: number) =>
    setInputs((p) => ({ ...p, [key]: n }));

  const moneyCls = vstate === "profit" ? "text-good" : vstate === "loss" ? "text-bad" : "text-ink";

  // Monthly P&L bars for the full variant.
  const pnl = [
    { name: "Revenue", v: model.monthlyRevenue, fill: "var(--color-ink)" },
    { name: "COGS", v: -model.cogsPerOrder * inputs.monthlyOrders, fill: "var(--color-accent)" },
    { name: "Fulfilment", v: -inputs.fulfilment * inputs.monthlyOrders, fill: "#8a3f1f" },
    { name: "CAC", v: -inputs.cac * inputs.monthlyOrders, fill: "var(--color-accent)" },
    { name: "Returns", v: -model.expectedReturnCost * inputs.monthlyOrders, fill: "#d99a7b" },
    { name: "Fixed", v: -inputs.fixedCosts, fill: "#9B958C" },
    { name: "Net", v: model.monthlyNet, fill: vstate === "profit" ? "var(--color-good)" : "var(--color-bad)" },
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Sliders */}
      <div className="space-y-7">
        {SLIDERS.map((def) => (
          <SliderRow
            key={def.key}
            def={def}
            value={inputs[def.key]}
            onChange={set(def.key)}
          />
        ))}
      </div>

      {/* Outputs */}
      <div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-8">
          <Output label="Profit per order">
            <Counter value={model.profitPerOrder} currency sign className={`text-5xl font-display font-medium ${moneyCls}`} />
          </Output>
          <Output label="Monthly net">
            <Counter value={model.monthlyNet} currency className={`text-5xl font-display font-medium ${moneyCls}`} />
            <p className="tnum mt-1.5 text-xs text-ink-faint">
              {model.netMarginPct.toFixed(1)}% margin
            </p>
          </Output>
          <Output label="Max safe CAC">
            <Counter value={model.maxSafeCac} currency className="text-5xl font-display font-medium text-ink" />
            <p className="mt-1.5 text-xs leading-5 text-ink-faint">
              Ad spend above this quietly destroys the business
            </p>
          </Output>
          <Output label="Break-even orders">
            {model.breakevenOrders === null ? (
              <p className="font-display text-2xl font-medium leading-tight text-bad">
                Unreachable at these numbers
              </p>
            ) : (
              <Counter value={model.breakevenOrders} className="text-5xl font-display font-medium text-ink" />
            )}
          </Output>
        </div>

        {/* Waterfall */}
        <div className="mt-10 border-t border-line pt-6">
          <p className="mb-4 text-xs uppercase tracking-[0.1em] text-ink-faint">
            Per-order breakdown
          </p>
          <WaterfallBar model={model} aov={inputs.aov} cac={inputs.cac} fulfilment={inputs.fulfilment} />
        </div>

        {/* Full variant only */}
        {variant === "full" && (
          <div className="mt-10 space-y-10 border-t border-line pt-8">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.1em] text-ink-faint">
                Monthly P&L at {inputs.monthlyOrders.toLocaleString("en-IN")} orders
              </p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={pnl} margin={{ top: 8, right: 8, bottom: 0, left: 8 }} barCategoryGap="18%">
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9B958C" }} axisLine={{ stroke: "var(--color-line)" }} tickLine={false} interval={0} />
                    <YAxis tick={{ fontSize: 10, fill: "#9B958C" }} axisLine={false} tickLine={false} tickFormatter={(v) => "₹" + Math.round(v / 1000) + "k"} width={52} />
                    <Tooltip
                      formatter={(v) => inr(Math.abs(Number(v)))}
                      contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-line)", borderRadius: 0, fontSize: 12, fontFamily: "Inter" }}
                      cursor={{ fill: "rgba(180,85,45,0.06)" }}
                    />
                    {pnl.map((d) => (
                      <Bar key={d.name} dataKey="v" fill={d.fill} />
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Deterministic verdict */}
            <div className="border-l-2 border-accent py-1 pl-5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={verdict(model, inputs)}
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="max-w-[620px] text-[17px] leading-7 text-ink-soft"
                >
                  {verdict(model, inputs)}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Output({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-2 text-xs uppercase tracking-[0.1em] text-ink-faint">{label}</p>
      {children}
    </div>
  );
}
