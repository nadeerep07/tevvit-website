import { formatDirham } from "dirham-kit";

export function formatAed(amount: number): string {
  return formatDirham(amount, {
    symbolType: "aed",
    locale: "en-AE",
    decimalDigits: 2,
    roundingMode: "half-expand",
  });
}
