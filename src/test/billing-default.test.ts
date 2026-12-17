import { describe, expect, it } from "vitest";

import { billingFromSearch } from "@/lib/pricing";
import { Route } from "@/routes/index";

const validateSearch = Route.options.validateSearch;
if (typeof validateSearch !== "function") {
  throw new Error("La ruta / no expone una función validateSearch");
}

describe("Frecuencia de pago por defecto", () => {
  it("sin parámetros en la URL, la página abre en pago mensual", () => {
    expect(billingFromSearch({})).toBe("mensual");
  });

  it("el pago anual se conserva cuando el visitante lo elige", () => {
    expect(billingFromSearch({ pago: "anual" })).toBe("anual");
  });

  it("un valor desconocido vuelve al pago mensual", () => {
    expect(billingFromSearch({ pago: "semanal" })).toBe("mensual");
  });

  it("la ruta / devuelve pago mensual cuando la URL no trae frecuencia", () => {
    expect(validateSearch({})).toMatchObject({ pago: "mensual" });
  });

  it("la ruta / conserva la frecuencia anual", () => {
    expect(validateSearch({ pago: "anual" })).toMatchObject({ pago: "anual" });
  });
});
