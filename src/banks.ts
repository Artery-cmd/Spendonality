import type { BankConfig } from "./types"

export const monzo: BankConfig = {
  name: "Monzo",
  columns: { date: "Date", amount: "Amount", merchant: "Name", category: "Category" },
  dateFormat: "DMY",
  spendingIsNegative: true,
  skipRow: (row) => row["Type"] === "Pot transfer",
};

export const banks: BankConfig[] = [monzo];