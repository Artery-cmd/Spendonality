export type Transaction = {
    date: string;
    amount: number; // Positive -> Money Spent
    category: string;
    merchant: string;
}

export type Row = Record<string, string>;

export type CsvImportProps = {
  onImport: (transactions: Transaction[]) => void;
};

export type BankConfig = {
  name: string;
  columns: {
  date: string;
  amount: string;
  merchant: string;
  category?: string;
};
  dateFormat: "DMY" | "YMD";
  spendingIsNegative: boolean;
  skipRow?: (row: Row) => boolean;
}