import type { BankConfig, Row, Transaction } from "../types";

export function createTransaction(row: Row, config: BankConfig): Transaction
{
    const date = parseDate(row[config.columns.date]);
    const pence = toPence(row[config.columns.amount]);

    const isSpending = config.spendingIsNegative ? pence < 0 : pence > 0;
    if (config.skipRow?.(row)) throw new Error("Skipped row");
    if (!isSpending) throw new Error("Not Spending");

    return {
        date,
        amount: Math.abs(pence) / 100,
        category: config.columns.category ? row[config.columns.category] : "Other",
        merchant: (row[config.columns.merchant] ?? "").trim(),
    };
}


export function toPence(raw: string): number {
    if (!raw) return 0;
    const s = raw.trim().replace(/[£\s]/g, "");
    const isNegative =
        (s.startsWith("(") && s.endsWith(")")) ||
        s.startsWith("-") ||
        s.endsWith("-");

    const cleaned = s.replace(/[^0-9.]/g, "")
    const value = parseFloat(cleaned);

    if (Number.isNaN(value)) return 0;

    const pence = Math.round(value * 100) * (isNegative ? -1 : 1);
    return pence;
}

export function parseDate(raw: string): string {
    if (!raw) return "";
    const s = raw.trim().split(/[/.-]/);

    if (s.length !== 3) throw new Error("Bad date");
    const [d, m, y] = s;
    if ([d, m, y].some((p) => Number.isNaN(Number(p)))) 
    {
        throw new Error("Bad date");
    }
    
    const mm = m.padStart(2, "0");
    const dd = d.padStart(2, "0"); 
    
    return `${y}-${mm}-${dd}`;
}


