"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function InflationCalculator() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("6");
  const [years, setYears] = useState("");
  const [result, setResult] = useState<{
    futureValue: number;
    purchasingPowerLoss: number;
    todayValue: number;
    rows: { year: number; value: number; purchasing: number }[];
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const a = parseFloat(amount);
    const r = parseFloat(rate) / 100;
    const n = parseFloat(years);
    if (!a || !r || !n || a <= 0 || n <= 0) {
      setError("Please enter valid positive values.");
      return;
    }
    const futureValue = a * Math.pow(1 + r, n);
    const todayValue = a / Math.pow(1 + r, n);
    const purchasingPowerLoss = ((a - todayValue) / a) * 100;
    const rows = Array.from({ length: Math.min(Math.ceil(n), 30) }, (_, i) => ({
      year: i + 1,
      value: a * Math.pow(1 + r, i + 1),
      purchasing: a / Math.pow(1 + r, i + 1),
    }));
    setResult({ futureValue, purchasingPowerLoss, todayValue, rows });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-rose-500 to-pink-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">📉 Inflation Calculator</h1>
        <p className="text-rose-100 text-sm">See how inflation erodes your purchasing power over time</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        {[
          { label: "Current Amount (₹)", val: amount, set: setAmount, ph: "e.g. 100000" },
          { label: "Inflation Rate (% p.a.)", val: rate, set: setRate, ph: "e.g. 6" },
          { label: "Number of Years", val: years, set: setYears, ph: "e.g. 20" },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500" />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-rose-500 text-white font-semibold py-3 rounded-xl hover:bg-rose-600 transition-colors">
          Calculate
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-rose-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Impact of Inflation</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-rose-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-rose-700">₹{fmt(result.futureValue)}</div>
              <div className="text-xs text-rose-500 mt-1">You need this much in {years} yrs</div>
            </div>
            <div className="bg-pink-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-pink-700">₹{fmt(result.todayValue)}</div>
              <div className="text-xs text-pink-500 mt-1">Today's value of ₹{fmt(parseFloat(amount))} in {years} yrs</div>
            </div>
            <div className="bg-red-50 rounded-xl p-4 text-center col-span-2">
              <div className="text-2xl font-bold text-red-600">{fmt(result.purchasingPowerLoss)}%</div>
              <div className="text-xs text-red-500 mt-1">Purchasing Power Lost</div>
            </div>
          </div>

          <div className="max-h-48 overflow-y-auto rounded-lg border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="text-left px-4 py-2 text-xs text-gray-500 font-medium">Year</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Cost (₹)</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Today's ₹{fmt(parseFloat(amount))} worth</th>
                </tr>
              </thead>
              <tbody>
                {result.rows.map(({ year, value, purchasing }) => (
                  <tr key={year} className="border-t border-gray-50">
                    <td className="px-4 py-2 text-gray-600">{year}</td>
                    <td className="px-4 py-2 text-right text-rose-700">₹{fmt(value)}</td>
                    <td className="px-4 py-2 text-right text-gray-500">₹{fmt(purchasing)}</td>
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
