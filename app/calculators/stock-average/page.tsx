"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
}
function fmtCurr(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

type Lot = { qty: string; price: string };

export default function StockAverageCalculator() {
  const [lots, setLots] = useState<Lot[]>([
    { qty: "", price: "" },
    { qty: "", price: "" },
  ]);
  const [result, setResult] = useState<{
    avgPrice: number;
    totalQty: number;
    totalInvestment: number;
  } | null>(null);
  const [error, setError] = useState("");

  function addLot() { setLots((l) => [...l, { qty: "", price: "" }]); }
  function removeLot(i: number) { setLots((l) => l.filter((_, idx) => idx !== i)); }
  function update(i: number, key: keyof Lot, v: string) {
    setLots((l) => l.map((row, idx) => (idx === i ? { ...row, [key]: v } : row)));
  }

  function calculate() {
    setError("");
    const parsed = lots.map((l) => ({ qty: parseFloat(l.qty), price: parseFloat(l.price) }));
    if (parsed.some((l) => isNaN(l.qty) || isNaN(l.price) || l.qty <= 0 || l.price <= 0)) {
      setError("Please enter valid quantities and prices for all rows.");
      return;
    }
    const totalInvestment = parsed.reduce((s, l) => s + l.qty * l.price, 0);
    const totalQty = parsed.reduce((s, l) => s + l.qty, 0);
    setResult({ avgPrice: totalInvestment / totalQty, totalQty, totalInvestment });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-slate-600 to-gray-700 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">📋 Stock Average Calculator</h1>
        <p className="text-slate-200 text-sm">Calculate your average cost when buying stocks at different prices</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div className="grid grid-cols-[1fr_1fr_auto] gap-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
          <span>Quantity (Shares)</span>
          <span>Buy Price (₹)</span>
          <span />
        </div>

        {lots.map((row, i) => (
          <div key={i} className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center">
            <input type="number" value={row.qty} onChange={(e) => update(i, "qty", e.target.value)}
              placeholder="e.g. 50"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500" />
            <input type="number" value={row.price} onChange={(e) => update(i, "price", e.target.value)}
              placeholder="e.g. 250"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-500" />
            <button onClick={() => removeLot(i)} disabled={lots.length <= 2}
              className="text-gray-400 hover:text-red-500 text-lg leading-none">×</button>
          </div>
        ))}

        <button onClick={addLot} className="text-sm text-slate-600 hover:underline">+ Add Purchase</button>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-slate-700 text-white font-semibold py-3 rounded-xl hover:bg-slate-800 transition-colors">
          Calculate Average
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Results</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-50 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-slate-700">₹{fmt(result.avgPrice)}</div>
              <div className="text-xs text-slate-500 mt-1">Average Cost Price</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-gray-700">{fmt(result.totalQty)}</div>
              <div className="text-xs text-gray-500 mt-1">Total Shares</div>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-blue-700">₹{fmtCurr(result.totalInvestment)}</div>
              <div className="text-xs text-blue-500 mt-1">Total Investment</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
