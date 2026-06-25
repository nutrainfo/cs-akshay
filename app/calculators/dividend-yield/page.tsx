"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
}
function fmtCurr(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function DividendYieldCalculator() {
  const [stockPrice, setStockPrice] = useState("");
  const [annualDividend, setAnnualDividend] = useState("");
  const [shares, setShares] = useState("100");
  const [result, setResult] = useState<{
    yieldPct: number;
    annualIncome: number;
    monthlyIncome: number;
    totalInvestment: number;
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const sp = parseFloat(stockPrice);
    const ad = parseFloat(annualDividend);
    const sh = parseFloat(shares);
    if (!sp || !ad || !sh || sp <= 0 || ad < 0 || sh <= 0) {
      setError("Please enter valid positive values.");
      return;
    }
    const yieldPct = (ad / sp) * 100;
    const annualIncome = ad * sh;
    setResult({
      yieldPct,
      annualIncome,
      monthlyIncome: annualIncome / 12,
      totalInvestment: sp * sh,
    });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">💵 Dividend Yield Calculator</h1>
        <p className="text-emerald-100 text-sm">Calculate annual dividend income and yield from your stock holdings</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        {[
          { label: "Stock Price (₹ per share)", val: stockPrice, set: setStockPrice, ph: "e.g. 500" },
          { label: "Annual Dividend per Share (₹)", val: annualDividend, set: setAnnualDividend, ph: "e.g. 20" },
          { label: "Number of Shares", val: shares, set: setShares, ph: "e.g. 100" },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-emerald-600 text-white font-semibold py-3 rounded-xl hover:bg-emerald-700 transition-colors">
          Calculate
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-emerald-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Dividend Summary</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 rounded-xl p-4 text-center col-span-2">
              <div className="text-3xl font-bold text-emerald-700">{fmt(result.yieldPct)}%</div>
              <div className="text-sm text-emerald-500 mt-1 font-medium">Dividend Yield</div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-green-700">₹{fmtCurr(result.annualIncome)}</div>
              <div className="text-xs text-green-500 mt-1">Annual Dividend Income</div>
            </div>
            <div className="bg-teal-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-teal-700">₹{fmtCurr(result.monthlyIncome)}</div>
              <div className="text-xs text-teal-500 mt-1">Monthly Equivalent</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center col-span-2">
              <div className="text-lg font-bold text-gray-700">₹{fmtCurr(result.totalInvestment)}</div>
              <div className="text-xs text-gray-500 mt-1">Total Investment</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
