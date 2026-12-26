import type { SliderDef } from "../../data/calculator";

/** §7.2 - label left, value right (tnum), thin 2px track, 16px accent thumb. */
export function SliderRow({
  def,
  value,
  onChange,
}: {
  def: SliderDef;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div>
      <div className="flex items-end justify-between">
        <label
          htmlFor={`sl-${def.key}`}
          className="text-sm text-ink-soft"
        >
          {def.label}
        </label>
        <span className="tnum text-sm font-medium text-ink">
          {def.format(value)}
        </span>
      </div>
      <input
        id={`sl-${def.key}`}
        type="range"
        className="slider mt-2"
        min={def.min}
        max={def.max}
        step={def.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="mt-1 flex justify-between text-[11px] text-ink-faint">
        <span className="tnum">{def.format(def.min)}</span>
        <span className="tnum">{def.format(def.max)}</span>
      </div>
    </div>
  );
}
