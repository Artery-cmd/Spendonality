export type Transaction = {
    date: string;
    amount: number; // Positive -> Money Spent
    category: string;
    merchant: string;
}

export type Row = Record<string, string>;

export type BankConfig = {
  name: string;
  columns: {
    date: string;
    amount?: string;
    debit?: string;
    credit?: string;
    merchant: string;
    category?: string;
};
  dateFormat: "DMY" | "YMD";
  spendingIsNegative: boolean;
  skipRow?: (row: Row) => boolean;
  hiddenColumns?: string[],
  detect: {
        requiredHeaders: string[],
        identifyingHeaders: string[];
    },
}

export type CsvImportProps = {
  onImport: (transactions: Transaction[]) => void;
  bank: BankConfig | null;
  onPreview: (rows: Row[], headers: string[]) => void;
  onBankDetected: (bank: BankConfig) => void;
};


