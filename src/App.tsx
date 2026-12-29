import './App.css';
import { useState } from 'react';

import { spendByWeekday, findBurstDays, consistencyScore, monthlyTotals, biggestSpender } from './analysis';
import { banks } from './banks'
import type { Row, BankConfig, Transaction } from './types';

import ScoreRing from './components/ScoreRing';
import CsvImport from './components/CsvImport';
import BankDropdown from './components/BankDropdown';
import TransactionHistory from './components/TransactionHistory';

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
  const [showHistory, setShowHistory] = useState(false);
  const data = transactions.length ? transactions : [];

  const byDay = spendByWeekday(data);
  const maxDay = Math.max(...byDay);

  const burstDays = findBurstDays(data);
  const score = consistencyScore(data);
  const totals = monthlyTotals(data);
  const biggestSpenders = biggestSpender(data);


  const handleBankSelect = (bank: BankConfig) => {
    setSelectedBank(bank);
    setBankDetected(false);
    setPreviewRows([]);
    setPreviewHeaders([]);
    setTransactions([]);
  };

  const [selectedBank, setSelectedBank] = useState<BankConfig | null>(null);
  const [previewRows, setPreviewRows] = useState<Row[]>([]);
  const [previewHeaders, setPreviewHeaders] = useState<string[]>([]);
  const [bankDetected, setBankDetected] = useState(false);

  return (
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
          <ScoreRing score={transactions.length > 0 ? score : 0} />
        </div>

        <div className="card">
          <h2>Burst Days</h2>
          {transactions.length > 0 ? <p className="empty"></p> : burstDays.length === 0 ? (
            <p className="empty">No Burst Days. Your wallet thanks you </p>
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

      <section className="card">
        <div className="import-controls">

          <section className="import">
            <h2>Import Csv</h2>
            <CsvImport
              onImport={setTransactions}
              bank={selectedBank}
              onPreview={(rows, headers) => { setPreviewRows(rows); setPreviewHeaders(headers); }}
              onBankDetected={(bank) => {
                setSelectedBank(bank);
                setBankDetected(true);
              }}
            />
          </section>

          <section className="bank-selection">
            <h2>Bank</h2>
            <BankDropdown banks={banks} value={selectedBank} onSelect={handleBankSelect} />
          </section>
        </div>

        {bankDetected && <p className="footer">Wrong bank detected? Try selecting manually</p>}
      </section>

      <div className="preview-wrapper">
    {previewRows.length > 0 && selectedBank && (
        <TransactionHistory
            previewRows={previewRows}
            previewHeaders={previewHeaders}
            selectedBank={selectedBank}
            showHistory={showHistory}
            onToggle={() => setShowHistory(!showHistory)}
        />
    )}
</div>
    </div>
  );
}