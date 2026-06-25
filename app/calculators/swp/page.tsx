"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function SWPCalculator() {
  const [corpus, setCorpus] = useState("");
  const [withdrawal, setWithdrawal] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [rows, setRows] = useState<{ year: number; withdrawn: number; balance: number }[]>([]);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const c = parseFloat(corpus);
    const w = parseFloat(withdrawal);
    const r = parseFloat(rate) / 100 / 12;
    const n = parseFloat(years);
    if (!c || !w || !r || !n || c <= 0 || w <= 0 || n <= 0) {
      setError("Please enter valid positive values.");
      return;
    }
    const data: { year: number; withdrawn: number; balance: number }[] = [];
    let balance = c;
    for (let yr = 1; yr <= n; yr++) {
      let totalWithdrawn = 0;
      for (let m = 0; m < 12; m++) {
        if (balance <= 0) break;
        balance = balance * (1 + r) - w;
        totalWithdrawn += w;
      }
      if (balance < 0) {
        data.push({ year: yr, withdrawn: totalWithdrawn + balance, balance: 0 });
        break;
      }
      data.push({ year: yr, withdrawn: totalWithdrawn, balance });
    }
    setRows(data);
  }

  const lastRow = rows[rows.length - 1];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">🏧 SWP Calculator</h1>
        <p className="text-orange-100 text-sm">Systematic Withdrawal Plan — monthly withdrawals from an invested corpus</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        {[
          { label: "Total Corpus (₹)", val: corpus, set: setCorpus, ph: "e.g. 5000000" },
          { label: "Monthly Withdrawal (₹)", val: withdrawal, set: setWithdrawal, ph: "e.g. 20000" },
          { label: "Expected Annual Return (%)", val: rate, set: setRate, ph: "e.g. 10" },
          { label: "Withdrawal Period (Years)", val: years, set: setYears, ph: "e.g. 20" },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-orange-500 text-white font-semibold py-3 rounded-xl hover:bg-orange-600 transition-colors">
          Calculate SWP
        </button>
      </div>

      {rows.length > 0 && lastRow && (
        <div className="bg-white rounded-xl border border-orange-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Results</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-orange-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-orange-700">₹{fmt(lastRow.balance)}</div>
              <div className="text-xs text-orange-500 mt-1">Remaining Balance after {lastRow.year}y</div>
            </div>
            <div className="bg-amber-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-amber-700">
                ₹{fmt(rows.reduce((s, r) => s + r.withdrawn, 0))}
              </div>
              <div className="text-xs text-amber-500 mt-1">Total Withdrawn</div>
            </div>
          </div>

          <div className="max-h-56 overflow-y-auto rounded-lg border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="text-left px-4 py-2 text-xs text-gray-500 font-medium">Year</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Withdrawn (₹)</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Balance (₹)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ year, withdrawn, balance }) => (
                  <tr key={year} className="border-t border-gray-50">
                    <td className="px-4 py-2 text-gray-600">{year}</td>
                    <td className="px-4 py-2 text-right text-orange-700">₹{fmt(withdrawn)}</td>
                    <td className="px-4 py-2 text-right font-medium text-gray-800">₹{fmt(balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
