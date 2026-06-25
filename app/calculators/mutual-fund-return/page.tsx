"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
}
function fmtCurr(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function MutualFundReturnCalculator() {
  const [purchaseNAV, setPurchaseNAV] = useState("");
  const [currentNAV, setCurrentNAV] = useState("");
  const [units, setUnits] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [result, setResult] = useState<{
    invested: number;
    currentValue: number;
    gain: number;
    absoluteReturn: number;
    cagr: number | null;
    years: number | null;
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const pNav = parseFloat(purchaseNAV);
    const cNav = parseFloat(currentNAV);
    const u = parseFloat(units);
    if (!pNav || !cNav || !u || pNav <= 0 || cNav <= 0 || u <= 0) {
      setError("Please enter valid NAV values and units.");
      return;
    }
    const invested = pNav * u;
    const currentValue = cNav * u;
    const gain = currentValue - invested;
    const absoluteReturn = (gain / invested) * 100;

    let cagr: number | null = null;
    let years: number | null = null;
    if (purchaseDate) {
      const purchaseDt = new Date(purchaseDate);
      const today = new Date();
      years = (today.getTime() - purchaseDt.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
      if (years > 0) {
        cagr = (Math.pow(currentValue / invested, 1 / years) - 1) * 100;
      }
    }
    setResult({ invested, currentValue, gain, absoluteReturn, cagr, years });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-teal-600 to-green-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">🏦 Mutual Fund Return Calculator</h1>
        <p className="text-teal-100 text-sm">Absolute return and CAGR for any NAV-based mutual fund investment</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        {[
          { label: "Purchase NAV (₹)", val: purchaseNAV, set: setPurchaseNAV, ph: "e.g. 25.50", type: "number" },
          { label: "Current NAV (₹)", val: currentNAV, set: setCurrentNAV, ph: "e.g. 48.75", type: "number" },
          { label: "Units Held", val: units, set: setUnits, ph: "e.g. 1000", type: "number" },
          { label: "Purchase Date (for CAGR) — optional", val: purchaseDate, set: setPurchaseDate, ph: "", type: "date" },
        ].map(({ label, val, set, ph, type }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input
              type={type}
              value={val}
              onChange={(e) => set(e.target.value)}
              placeholder={ph}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-teal-600 text-white font-semibold py-3 rounded-xl hover:bg-teal-700 transition-colors">
          Calculate Returns
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-teal-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Returns Summary</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-gray-700">₹{fmtCurr(result.invested)}</div>
              <div className="text-xs text-gray-500 mt-1">Amount Invested</div>
            </div>
            <div className="bg-teal-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-teal-700">₹{fmtCurr(result.currentValue)}</div>
              <div className="text-xs text-teal-500 mt-1">Current Value</div>
            </div>
            <div className={`rounded-xl p-4 text-center ${result.gain >= 0 ? "bg-green-50" : "bg-red-50"}`}>
              <div className={`text-xl font-bold ${result.gain >= 0 ? "text-green-700" : "text-red-600"}`}>
                {result.gain >= 0 ? "+" : ""}₹{fmtCurr(Math.abs(result.gain))}
              </div>
              <div className={`text-xs mt-1 ${result.gain >= 0 ? "text-green-500" : "text-red-400"}`}>
                {result.gain >= 0 ? "Gain" : "Loss"}
              </div>
            </div>
            <div className={`rounded-xl p-4 text-center ${result.absoluteReturn >= 0 ? "bg-emerald-50" : "bg-red-50"}`}>
              <div className={`text-xl font-bold ${result.absoluteReturn >= 0 ? "text-emerald-700" : "text-red-600"}`}>
                {result.absoluteReturn >= 0 ? "+" : ""}{fmt(result.absoluteReturn)}%
              </div>
              <div className={`text-xs mt-1 ${result.absoluteReturn >= 0 ? "text-emerald-500" : "text-red-400"}`}>
                Absolute Return
              </div>
            </div>
            {result.cagr !== null && result.years !== null && (
              <div className={`rounded-xl p-4 text-center col-span-2 ${result.cagr >= 0 ? "bg-blue-50" : "bg-red-50"}`}>
                <div className={`text-2xl font-bold ${result.cagr >= 0 ? "text-blue-700" : "text-red-600"}`}>
                  {result.cagr >= 0 ? "+" : ""}{fmt(result.cagr)}% p.a.
                </div>
                <div className="text-xs text-blue-500 mt-1">
                  CAGR over {fmt(result.years)} years
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
