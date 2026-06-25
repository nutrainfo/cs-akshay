"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function LumpsumCalculator() {
  const [investment, setInvestment] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState<{ fv: number; gain: number } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const p = parseFloat(investment);
    const r = parseFloat(rate) / 100;
    const n = parseFloat(years);
    if (!p || !r || !n || p <= 0 || r <= 0 || n <= 0) {
      setError("Please enter valid positive values.");
      return;
    }
    const fv = p * Math.pow(1 + r, n);
    setResult({ fv, gain: fv - p });
  }

  const yearlyData = (() => {
    const p = parseFloat(investment);
    const r = parseFloat(rate) / 100;
    const n = parseFloat(years);
    if (!p || !r || !n || p <= 0 || r <= 0 || n <= 0) return [];
    return Array.from({ length: Math.min(Math.ceil(n), 30) }, (_, i) => ({
      year: i + 1,
      value: p * Math.pow(1 + r, i + 1),
    }));
  })();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>
      </div>

      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">💰 Lumpsum Calculator</h1>
        <p className="text-green-100 text-sm">Future value of a one-time investment with compound interest</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Investment Amount (₹)</label>
          <input type="number" value={investment} onChange={(e) => setInvestment(e.target.value)}
            placeholder="e.g. 500000"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Expected Annual Return (%)</label>
          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)}
            placeholder="e.g. 12"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Investment Period (Years)</label>
          <input type="number" value={years} onChange={(e) => setYears(e.target.value)}
            placeholder="e.g. 10"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button onClick={calculate}
          className="w-full bg-green-600 text-white font-semibold py-3 rounded-xl hover:bg-green-700 transition-colors">
          Calculate
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-green-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Results</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-gray-700">₹{fmt(parseFloat(investment))}</div>
              <div className="text-xs text-gray-500 mt-1">Invested</div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-green-700">₹{fmt(result.gain)}</div>
              <div className="text-xs text-green-500 mt-1">Wealth Gained</div>
            </div>
            <div className="bg-emerald-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-emerald-700">₹{fmt(result.fv)}</div>
              <div className="text-xs text-emerald-500 mt-1">Future Value</div>
            </div>
          </div>

          {yearlyData.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Year-by-Year Growth</h3>
              <div className="max-h-48 overflow-y-auto rounded-lg border border-gray-100">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="text-left px-4 py-2 text-xs text-gray-500 font-medium">Year</th>
                      <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Value (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {yearlyData.map(({ year, value }) => (
                      <tr key={year} className="border-t border-gray-50">
                        <td className="px-4 py-2 text-gray-600">{year}</td>
                        <td className="px-4 py-2 text-right font-medium text-gray-800">₹{fmt(value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
