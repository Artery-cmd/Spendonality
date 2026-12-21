import { useState } from "react";
import Papa from "papaparse";
import type { CsvImportProps, Row, Transaction } from "../types";
import { createTransaction } from "../utils/clean";
import { monzo } from "../banks";

export default function CsvImport({ onImport }: CsvImportProps) {
    const [rows, setRows] = useState<Row[]>([]);
    const [headers, setHeaders] = useState<string[]>([]);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        Papa.parse<Row>(file, {
            header: true,
            skipEmptyLines: true,
            complete: (res) => {
                console.log(res.data);
                setHeaders(res.meta.fields ?? []);
                setRows(res.data);
                const transactions: Transaction[] = [];
                for (const r of res.data) {
                    try {
                        transactions.push(
                            createTransaction(r, monzo)
                        );
                    } catch {
                        // skip junk rows
                    }
                }
                onImport(transactions);
            },
        });
    };
    return (
        <div>
            <input type="file" accept=".csv" onChange={handleFile} />

            <section className="transactions">
                <table>
                    <thead>
                        <tr>
                            {headers.map((h) => (<th key={h}>{h}</th>))}

                        </tr>
                    </thead>
                    <tbody>
                        {rows.slice(0, 20).map((row, i) => (
                            <tr key={i}>
                                {headers.map((h) => (
                                    <td key={h}>{row[h]}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>
        </div>

    );
}