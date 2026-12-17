export const PRICING = { monthlyCents: 599, annualCents: 4999, trialDays: 14 } as const;

export type Billing = "mensual" | "anual";

export function billingFromSearch(search: Record<string, unknown>): Billing {
  return search["pago"] === "anual" ? "anual" : "mensual";
}

export function annualComparison() {
  const twelveMonthsCents = PRICING.monthlyCents * 12;
  const savingsCents = twelveMonthsCents - PRICING.annualCents;
  return {
    twelveMonthsCents,
    savingsCents,
    savingsPercent: Math.round((savingsCents / twelveMonthsCents) * 100),
  };
}

export function priceLabel(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}
