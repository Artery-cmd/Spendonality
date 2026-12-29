import { banks } from '../banks';
import type { BankConfig } from '../types';

export default function DetectBank(rows: string[]): BankConfig | undefined{
    const scores = new Map<BankConfig, number>();
    const minimumScore: number = 4;

    banks.forEach((bank) => {
        let score = scores.get(bank) ?? 0;
        const headerSet = new Set(rows);

        const hasRequiredHeaders = bank.detect.requiredHeaders.every(
            (header) => headerSet.has(header)
        );

        if (!hasRequiredHeaders) return;

        bank.detect.identifyingHeaders.forEach((header => {
            score += headerSet.has(header) ? 1 : -1;
        }));

        scores.set(bank, score);
    });

    const highestScore = Math.max(...scores.values());

    const bestBank = [...scores.entries()]
        .find(([bank, score]) => score === highestScore && score >= minimumScore)?.[0];

    return bestBank;
}
