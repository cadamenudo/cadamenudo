import { describe, expect, it } from "vitest";
import { annualComparison, PRICING } from "@/lib/pricing";

describe("Comparación del pago mensual y el anual", () => {
  it("doce mensualidades de $5.99 suman $71.88", () => {
    expect(annualComparison().twelveMonthsCents).toBe(7188);
  });
  it("el pago anual de $49.99 ahorra $21.89 frente a doce mensualidades", () => {
    expect(annualComparison().savingsCents).toBe(2189);
  });
  it("el ahorro anual redondeado es aproximadamente el 30%", () => {
    expect(annualComparison().savingsPercent).toBe(30);
  });
  it("la prueba gratuita dura 14 días", () => {
    expect(PRICING.trialDays).toBe(14);
  });
});
