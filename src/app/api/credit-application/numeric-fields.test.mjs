import assert from "node:assert/strict";
import test from "node:test";
import { normalizeCreditApplicationNumbers } from "./numeric-fields.ts";

test("accepts number-input values serialized as strings and preserves optional zeroes", () => {
  const result = normalizeCreditApplicationNumbers({
    requestedAmount: "15000",
    desiredDuration: "60",
    dependentsCount: "0",
    householdComposition: "1",
    rentOrMortgage: "0",
    maxMonthlyPayment: "",
    assetCashPrice: 0,
  });

  assert.deepEqual(result, {
    success: true,
    fields: {
      requestedAmount: 15000,
      desiredDuration: 60,
      dependentsCount: 0,
      householdComposition: 1,
      rentOrMortgage: 0,
      maxMonthlyPayment: null,
      assetCashPrice: 0,
    },
  });
});

test("rejects invalid amounts and durations that cannot fit database columns", () => {
  const validInput = {
    requestedAmount: "15000",
    desiredDuration: "60",
    dependentsCount: "0",
    householdComposition: "1",
  };

  assert.deepEqual(
    normalizeCreditApplicationNumbers({ ...validInput, requestedAmount: "NaN" }),
    { success: false, error: "Montant demandé invalide" }
  );
  assert.deepEqual(
    normalizeCreditApplicationNumbers({ ...validInput, desiredDuration: "60.5" }),
    { success: false, error: "Durée invalide (1-360 mois)" }
  );
  assert.deepEqual(
    normalizeCreditApplicationNumbers({ ...validInput, desiredDuration: "361" }),
    { success: false, error: "Durée invalide (1-360 mois)" }
  );
});
