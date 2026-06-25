"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
}

export default function CAGRCalculator() {
  const [initial, setInitial] = useState("");
  const [final, setFinal] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState<{ cagr: number; absoluteReturn: number } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const iv = parseFloat(initial);
    const fv = parseFloat(final);
    const n = parseFloat(years);
    if (!iv || !fv || !n || iv <= 0 || fv <= 0 || n <= 0) {
      setError("Please enter valid positive values.");
      return;
    }
    const cagr = (Math.pow(fv / iv, 1 / n) - 1) * 100;
    const absoluteReturn = ((fv - iv) / iv) * 100;
    setResult({ cagr, absoluteReturn });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">📈 CAGR Calculator</h1>
        <p className="text-blue-100 text-sm">Compound Annual Growth Rate — the smoothed annual return on an investment</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Initial Investment (₹)</label>
          <input
            type="number"
            value={initial}
            onChange={(e) => setInitial(e.target.value)}
            placeholder="e.g. 100000"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Final Value (₹)</label>
          <input
            type="number"
            value={final}
            onChange={(e) => setFinal(e.target.value)}
            placeholder="e.g. 200000"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Number of Years</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            placeholder="e.g. 5"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={calculate}
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition-colors"
        >
          Calculate CAGR
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Results</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-blue-700">{fmt(result.cagr)}%</div>
              <div className="text-xs text-blue-500 mt-1 font-medium">CAGR (Annual)</div>
            </div>
            <div className="bg-indigo-50 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-indigo-700">{fmt(result.absoluteReturn)}%</div>
              <div className="text-xs text-indigo-500 mt-1 font-medium">Absolute Return</div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
            <p className="font-medium text-gray-800 mb-1">Formula</p>
            <p>CAGR = (Final Value / Initial Value)^(1/n) − 1</p>
            <p className="mt-1 text-xs text-gray-400">where n = number of years</p>
          </div>
        </div>
      )}
    </div>
  );
}
