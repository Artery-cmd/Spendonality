import type { BankConfig, Row, Transaction } from "../types";

export function createTransaction(row: Row, config: BankConfig): Transaction {
    if (config.skipRow?.(row)) {
        throw new Error("Skipped row");
    }

    const date = parseDate(
        row[config.columns.date],
        config.dateFormat
    );

    let pence: number;

    if (config.columns.amount) {
        pence = toPence(row[config.columns.amount]);
    } else {
        const debitRaw = config.columns.debit
            ? row[config.columns.debit]
            : "";

        const creditRaw = config.columns.credit
            ? row[config.columns.credit]
            : "";

        const debit = debitRaw?.trim() ? toPence(debitRaw) : 0;
        const credit = creditRaw?.trim() ? toPence(creditRaw) : 0;

        if (debit !== 0 && credit !== 0) {
            throw new Error("Both debit and credit amounts are populated");
        }

        pence = debit !== 0
            ? -Math.abs(debit)
            : Math.abs(credit);
    }

    const isSpending = config.spendingIsNegative
        ? pence < 0
        : pence > 0;

    if (!isSpending) {
        throw new Error("Not Spending");
    }

    return {
        date,
        amount: Math.abs(pence) / 100,
        category: config.columns.category
            ? row[config.columns.category] || "Other"
            : "Other",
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

export function parseDate(
    raw: string,
    format: "DMY" | "YMD" = "DMY"
): string {
    if (!raw?.trim()) return "";

    const value = raw.trim();

    const months: Record<string, number> = {
        jan: 1, feb: 2, mar: 3, apr: 4,
        may: 5, jun: 6, jul: 7, aug: 8,
        sep: 9, oct: 10, nov: 11, dec: 12
    };

    // Supports: 25 July 2026, 29-Dec-14,
    // Mon, 21 Mar 2022 14:54:37 GMT
    const namedDate = value.match(
        /(?:[A-Za-z]{3},?\s+)?(\d{1,2})[\s-]+([A-Za-z]{3,9})[\s-]+(\d{2,4})/
    );

    if (namedDate) {
        const day = Number(namedDate[1]);
        const month = months[namedDate[2].slice(0, 3).toLowerCase()];
        let year = Number(namedDate[3]);

        if (year < 100) {
            year += year < 50 ? 2000 : 1900;
        }

        return validateDate(year, month, day);
    }

    // Supports numerical dates such as 25/07/2026
    // and ISO dates such as 2026-07-25
    const dateString = value.split(/[ T]/)[0];
    const parts = dateString.split(/[/. -]/);

    if (parts.length !== 3) {
        throw new Error("Bad date");
    }

    if (parts.some((part) => !/^\d+$/.test(part))) {
        throw new Error("Bad date");
    }

    let year: number;
    let month: number;
    let day: number;

    if (format === "YMD") {
        [year, month, day] = parts.map(Number);
    } else {
        [day, month, year] = parts.map(Number);
    }

    if (year < 100) {
        year += year < 50 ? 2000 : 1900;
    }

    return validateDate(year, month, day);
}

function validateDate(
    year: number,
    month: number,
    day: number
): string {
    const date = new Date(Date.UTC(year, month - 1, day));

    if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
    ) {
        throw new Error("Invalid date");
    }

    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}


