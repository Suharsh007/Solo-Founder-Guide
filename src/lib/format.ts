// Indian digit grouping for currency: ₹1,23,450 (not Western ₹123,450).

/**
 * Format a number as Indian-grouped currency.
 *   inr(123456)     → "₹1,23,456"
 *   inr(850)        → "₹850"
 *   inr(-55)        → "−₹55"
 */
export function inr(n: number, opts: { sign?: boolean } = {}): string {
  const negative = n < 0;
  const abs = Math.abs(Math.round(n));
  let grouped = abs.toLocaleString("en-IN");
  let out = grouped;
  if (opts.sign && n > 0) out = `+${grouped}`;
  return (negative ? "−" : "") + "₹" + out;
}

/** Plain Indian-grouped number (no ₹ sign). */
export function groupIN(n: number): string {
  return Math.abs(Math.round(n)).toLocaleString("en-IN");
}
