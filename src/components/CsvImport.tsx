import { useState } from "react";
import Papa from "papaparse";

export default function CsvImport(){
    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (res) => console.log(res.data),
        });
    };
    return (
        <input type="file" accept=".csv" onChange={handleFile} />
    );
}