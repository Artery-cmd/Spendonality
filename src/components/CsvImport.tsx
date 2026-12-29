import './CsvImport.css';

import { useState } from "react";
import Papa from "papaparse";

import type { CsvImportProps, Row, Transaction } from "../types";

import { createTransaction } from "../utils/clean";
import DetectBank from '../utils/bankdetection';



export default function CsvImport({ onImport, bank, onPreview, onBankDetected }: CsvImportProps) {

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        Papa.parse<Row>(file, {
            header: true,
            skipEmptyLines: true,
            beforeFirstChunk: (chunk) => {
                const lines = chunk.split(/\r?\n/);
                const firstLine = lines[0]?.replace(/^\uFEFF/, "").trim();

                if (firstLine?.startsWith("Statement for ")) {
                    return lines.slice(1).join("\n");
                }

                return chunk;
            },
            complete: (res) => {


                const headers = res.meta.fields ?? [];

                // Manually Selected Bank > Detected Bank
                const selectedBank = bank ?? DetectBank(headers);

                if (!selectedBank) {
                    console.warn("Could not identify bank");
                    return;
                }

                onBankDetected(selectedBank);

                const visibleHeaders = (res.meta.fields ?? []).filter(
                    (h) => !selectedBank.hiddenColumns?.includes(h)
                );

                const previewRows: Row[] = [];
                const transactions: Transaction[] = [];

                for (const row of res.data) {
                    try {
                        const transaction = createTransaction(row, selectedBank);

                        // Only include successfully created spending transactions
                        previewRows.push(row);
                        transactions.push(transaction);
                    } catch (error) {
                        console.warn("Row skipped:", row, error);
                        // Skip income, invalid rows and bank-specific excluded rows
                    }
                }

                console.log(`Filtered out ${res.data.length - previewRows.length} rows`);

                onPreview(previewRows, visibleHeaders);
                onImport(transactions);
            },
        });
    };

    return (
        <input type="file" accept=".csv" onChange={handleFile} />
    );
}