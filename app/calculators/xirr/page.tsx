"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
}

type CashFlow = { date: string; amount: string };

function computeXIRR(flows: { date: Date; amount: number }[]): number | null {
  const dates = flows.map((f) => f.date);
  const amounts = flows.map((f) => f.amount);
  const t0 = dates[0];
  const days = dates.map((d) => (d.getTime() - t0.getTime()) / (1000 * 60 * 60 * 24));

  function npv(rate: number) {
    return amounts.reduce((sum, a, i) => sum + a / Math.pow(1 + rate, days[i] / 365), 0);
  }
  function npvDeriv(rate: number) {
    return amounts.reduce(
      (sum, a, i) => sum - ((days[i] / 365) * a) / Math.pow(1 + rate, days[i] / 365 + 1),
      0
    );
  }

  let rate = 0.1;
  for (let i = 0; i < 300; i++) {
    const f = npv(rate);
    const df = npvDeriv(rate);
    if (Math.abs(df) < 1e-12) return null;
    const newRate = rate - f / df;
    if (Math.abs(newRate - rate) < 1e-8) return newRate;
    rate = newRate;
    if (rate < -0.9999) rate = -0.9999;
  }
  return null;
}

export default function XIRRCalculator() {
  const [flows, setFlows] = useState<CashFlow[]>([
    { date: "", amount: "" },
    { date: "", amount: "" },
  ]);
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");

  function addRow() {
    setFlows((f) => [...f, { date: "", amount: "" }]);
  }
  function removeRow(i: number) {
    setFlows((f) => f.filter((_, idx) => idx !== i));
  }
  function update(i: number, key: keyof CashFlow, value: string) {
    setFlows((f) => f.map((row, idx) => (idx === i ? { ...row, [key]: value } : row)));
  }

  function calculate() {
    setError("");
    setResult(null);
    const parsed = flows.map((f) => ({ date: new Date(f.date), amount: parseFloat(f.amount) }));
    if (parsed.some((f) => isNaN(f.date.getTime()) || isNaN(f.amount))) {
      setError("Fill in all rows with valid dates and amounts.");
      return;
    }
    const sorted = [...parsed].sort((a, b) => a.date.getTime() - b.date.getTime());
    const xirr = computeXIRR(sorted);
    if (xirr === null) {
      setError("Could not converge. Check that cash flows have sign changes.");
      return;
    }
    setResult(xirr * 100);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>
      </div>

      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">📊 XIRR Calculator</h1>
        <p className="text-indigo-100 text-sm">Extended IRR for SIPs and irregular cash flows — use negative amounts for investments, positive for redemptions</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div className="grid grid-cols-[1fr_1fr_auto] gap-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
          <span>Date</span>
          <span>Amount (₹)</span>
          <span />
        </div>

        {flows.map((row, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center">
            <input
              type="date"
              value={row.date}
              onChange={(e) => update(i, "date", e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="number"
              value={row.amount}
              onChange={(e) => update(i, "amount", e.target.value)}
              placeholder="-10000 or +200000"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={() => removeRow(i)}
              className="text-gray-400 hover:text-red-500 text-lg leading-none"
              disabled={flows.length <= 2}
            >
              ×
            </button>
          </div>
        ))}

        <button onClick={addRow} className="text-sm text-indigo-600 hover:underline">+ Add Row</button>
        <p className="text-xs text-gray-400">Tip: Use negative values for money invested, positive for money received (redemption).</p>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={calculate}
          className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 transition-colors"
        >
          Calculate XIRR
        </button>
      </div>

      {result !== null && (
        <div className="bg-white rounded-xl border border-indigo-100 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Result</h2>
          <div className="bg-indigo-50 rounded-xl p-6 text-center">
            <div className="text-4xl font-bold text-indigo-700">{fmt(result)}%</div>
            <div className="text-sm text-indigo-500 mt-1 font-medium">XIRR (Annualised)</div>
          </div>
        </div>
      )}
    </div>
  );
}
