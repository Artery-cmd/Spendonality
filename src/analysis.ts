import type { Transaction } from "./types";

const consistencyHarshness: number = 35;

export function spendByWeekday(transactions: Transaction[]): number[] {
    const totals = [0, 0, 0, 0, 0, 0, 0]; // Sunday to Saturday
    for (const t of transactions) {
        totals[new Date(t.date).getUTCDay()] += t.amount;
    }
    return totals;
}

// Find days with a burst of transactions
export function findBurstDays(transactions: Transaction[], minCount = 3): string[] {
    const counts = new Map<string, number>();
    const burstDays: string[] = [];
    for (const t of transactions) {
        counts.set(t.date, (counts.get(t.date) ?? 0) + 1);
    }
    for (const [date, count] of counts) {
        if (count >= minCount) {
            burstDays.push(date.split("-").reverse().join("/"));
        }
    }
    return burstDays;
}

export function consistencyScore(transactions: Transaction[]): number {
    const values = [...dailyTotals(transactions).values()];
    if (values.length < 2) return 100;

    const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
    if (mean === 0) return 100;

    const variance = values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length;
    const rsd = Math.sqrt(variance) / mean;

    return Math.max(0, Math.round(100 - rsd * consistencyHarshness));
}

export function dailyTotals(transactions: Transaction[]): number[] {
    const totals = new Map<string, number>();
    for (const t of transactions) {
        totals.set(t.date, (totals.get(t.date) ?? 0) + t.amount);
    }
    if (totals.size === 0 ) return [];

    const dates = [...totals.keys()].sort();
    const end = new Date(dates[dates.length-1]);
    const values: number[] = [];

    for (const d = new Date(dates[0]); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
        values.push(totals.get(d.toISOString().slice(0, 10)) ?? 0);
    }
    return values;
}

export function monthlyTotals(transactions: Transaction[]): Map<string, number> {
    const totals = new Map<string, number>();
    for (const t of transactions) {
        const month = t.date.slice(0, 7);
        totals.set(month, (totals.get(month) ?? 0) + t.amount);
    }
    return totals;
}

export function biggestSpender(transactions: Transaction[]): Map<string, number> {
    const totals = new Map<string, number>();
    for (const t of transactions) {
        const merchant = t.merchant;
        totals.set(merchant, (totals.get(merchant) ?? 0) + t.amount);
    }
    return new Map([...totals].sort((a, b) => b[1] - a[1]).slice(0, 3));
}

