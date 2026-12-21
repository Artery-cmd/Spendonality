import { sampleData } from './sampledata.ts';
import { spendByWeekday, findBurstDays, consistencyScore, monthlyTotals, biggestSpender } from './analysis.ts';
import './App.css';
import ScoreRing from './ScoreRing';
import CsvImport from './components/CsvImport.tsx';
import { useState } from "react";
import type { Transaction } from "./types";

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];


function formatMonth(month: string): string {
    return new Date(`${month}-01`).toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });
}

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const data = transactions.length ? transactions : sampleData;

  const byDay = spendByWeekday(data);
  const maxDay = Math.max(...byDay);

  const burstDays = findBurstDays(data);
  const score = consistencyScore(data);
  const totals = monthlyTotals(data);
  const biggestSpenders = biggestSpender(data);

  
  return(
     <div className="app">
    <header>
      <h1>Spendonality</h1>
      <p className="tagline">Your spending, decoded</p>
    </header>

    <section className="card">
      <h2>Spend by Weekday</h2>
      <ul className="weekdays">
        {byDay.map((total, i) => (
          <li key={days[i]}>
            <span className="day">{days[i]}</span>
            <div className="bar">
              <div className="fill" style={{ width: `${maxDay ? (total / maxDay) * 100 : 0}%` }} />
            </div>
            <span className="amount">£{total.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </section>

    <section className="stats">
  <div className="card">
    <h2>Consistency</h2>
    <ScoreRing score={score} />
  </div>

  <div className="card">
    <h2>Burst Days</h2>
    {burstDays.length === 0 ? (
      <p className="empty">None</p>
    ) : (
      <div className="chips">
        {burstDays.map(d => (
          <span className="chip" key={d}>{d.split("-").reverse().join("/")}</span>
        ))}
      </div>
    )}
  </div>
</section>

    <section className="card">
      <h2>Monthly Totals</h2>
      <ul className="months">
        {[...totals].map(([month, total]) => (
          <li key={month}>
            <span>{formatMonth(month)}</span>
            <span>£{total.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </section>

    <section className="card">
      <h2>Where It Goes</h2>
      <ul className="merchants">
        {[...biggestSpenders].map(([merchant, total]) => (
          <li key={merchant}>
            <span>{merchant}</span>
            <span className="amount">{total.toLocaleString("en-GB", { style: "currency", currency: "GBP" })}</span>
          </li>
        ))}
      </ul>
    </section>

    <section className="import">
      <h2>Import Csv</h2>
      <CsvImport onImport={setTransactions} />
      <pre>{JSON.stringify(transactions.slice(0, 3), null, 2)}</pre>
    </section>
  </div>
  );
}