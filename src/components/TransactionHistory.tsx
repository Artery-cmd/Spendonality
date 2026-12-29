import './TransactionHistory.css';

import type { Row, BankConfig } from "../types";
import { parseDate } from "../utils/clean";

interface TransactionHistoryProps {
    previewRows: Row[];
    previewHeaders: string[];
    selectedBank: BankConfig;
    showHistory: boolean;
    onToggle: () => void;
}

function formatMonth(month: string): string {
    return new Date(`${month}-01`).toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}

export default function TransactionHistory({
    previewRows,
    previewHeaders,
    selectedBank,
    showHistory,
    onToggle
}: TransactionHistoryProps) {

    // Group rows by month
    const groupedRows = new Map<string, Row[]>();

    previewRows.forEach((row) => {
        const rawDate = row[selectedBank.columns.date];
        const date = parseDate(rawDate, selectedBank.dateFormat);
        const month = date.slice(0, 7);

        if (!groupedRows.has(month)) {
            groupedRows.set(month, []);
        }

        groupedRows.get(month)!.push(row);
    });

    // Sort months newest first
    const sortedMonths = [...groupedRows.entries()].sort(
        ([a], [b]) => b.localeCompare(a)
    );

    return (
        <section className="card preview-card">
            <div className="history-header">
                <h2>Transaction History</h2>

                <button className="history-button" onClick={onToggle}>
                    {showHistory ? "Hide History" : "Show History"}
                </button>
            </div>
            { showHistory && (
            <div className="transactions">
                <table>
                    <thead>
                        <tr>
                            {previewHeaders.map((h) => (
                                <th key={h}>{h}</th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {sortedMonths.map(([month, rows]) => (
                            <>
                                <tr className="month-heading" key={month}>
                                    <td colSpan={previewHeaders.length}>
                                        {formatMonth(month)}
                                    </td>
                                </tr>

                                {rows.map((row, i) => (
                                    <tr key={`${month}-${i}`}>
                                        {previewHeaders.map((h) => (
                                            <td key={h}>{row[h]}</td>
                                        ))}
                                    </tr>
                                ))}
                            </>
                        ))}
                    </tbody>
                </table>
            </div>
            )}
        </section>
    );
}