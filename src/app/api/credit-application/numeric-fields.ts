export interface CreditApplicationNumericFields {
  dependentsCount: number;
  householdComposition: number;
  rentOrMortgage: number | null;
  requestedAmount: number;
  desiredDuration: number;
  maxMonthlyPayment: number | null;
  assetCashPrice: number | null;
}

type NumericFieldsResult =
  | { success: true; fields: CreditApplicationNumericFields }
  | { success: false; error: string };

function parseNumber(value: unknown): number | null {
  if (typeof value !== "number" && typeof value !== "string") return null;
  if (typeof value === "string" && value.trim() === "") return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function parseOptionalNumber(value: unknown): number | null | undefined {
  if (value === undefined || value === null || value === "") return null;
  return parseNumber(value) ?? undefined;
}

export function normalizeCreditApplicationNumbers(
  body: Record<string, unknown>
): NumericFieldsResult {
  const requestedAmount = parseNumber(body.requestedAmount);
  if (requestedAmount === null || requestedAmount <= 0) {
    return { success: false, error: "Montant demandé invalide" };
  }

  const desiredDuration = parseNumber(body.desiredDuration);
  if (
    desiredDuration === null ||
    !Number.isInteger(desiredDuration) ||
    desiredDuration <= 0 ||
    desiredDuration > 360
  ) {
    return { success: false, error: "Durée invalide (1-360 mois)" };
  }

  const dependentsCount = parseNumber(body.dependentsCount);
  if (
    dependentsCount === null ||
    !Number.isInteger(dependentsCount) ||
    dependentsCount < 0
  ) {
    return { success: false, error: "Nombre de personnes à charge invalide" };
  }

  const householdComposition = parseNumber(body.householdComposition);
  if (
    householdComposition === null ||
    !Number.isInteger(householdComposition) ||
    householdComposition < 1
  ) {
    return { success: false, error: "Composition du ménage invalide" };
  }

  const rentOrMortgage = parseOptionalNumber(body.rentOrMortgage);
  const maxMonthlyPayment = parseOptionalNumber(body.maxMonthlyPayment);
  const assetCashPrice = parseOptionalNumber(body.assetCashPrice);
  if (
    rentOrMortgage === undefined ||
    rentOrMortgage !== null && rentOrMortgage < 0 ||
    maxMonthlyPayment === undefined ||
    maxMonthlyPayment !== null && maxMonthlyPayment < 0 ||
    assetCashPrice === undefined ||
    assetCashPrice !== null && assetCashPrice < 0
  ) {
    return { success: false, error: "Un montant facultatif est invalide" };
  }

  return {
    success: true,
    fields: {
      dependentsCount,
      householdComposition,
      rentOrMortgage,
      requestedAmount,
      desiredDuration,
      maxMonthlyPayment,
      assetCashPrice,
    },
  };
}
