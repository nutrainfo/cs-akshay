"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
}
function fmtCurr(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

type Holding = { name: string; invested: string; current: string; years: string };

export default function PortfolioReturnCalculator() {
  const [holdings, setHoldings] = useState<Holding[]>([
    { name: "", invested: "", current: "", years: "" },
    { name: "", invested: "", current: "", years: "" },
  ]);
  const [result, setResult] = useState<{
    totalInvested: number;
    totalCurrent: number;
    absoluteReturn: number;
    rows: { name: string; invested: number; current: number; absReturn: number; cagr: number | null }[];
  } | null>(null);
  const [error, setError] = useState("");

  function addRow() { setHoldings((h) => [...h, { name: "", invested: "", current: "", years: "" }]); }
  function removeRow(i: number) { setHoldings((h) => h.filter((_, idx) => idx !== i)); }
  function update(i: number, key: keyof Holding, v: string) {
    setHoldings((h) => h.map((row, idx) => (idx === i ? { ...row, [key]: v } : row)));
  }

  function calculate() {
    setError("");
    const parsed = holdings.map((h) => ({
      name: h.name || `Holding ${holdings.indexOf(h) + 1}`,
      invested: parseFloat(h.invested),
      current: parseFloat(h.current),
      years: parseFloat(h.years),
    }));
    if (parsed.some((h) => isNaN(h.invested) || isNaN(h.current) || h.invested <= 0 || h.current < 0)) {
      setError("Please fill in invested and current values for all rows.");
      return;
    }
    const totalInvested = parsed.reduce((s, h) => s + h.invested, 0);
    const totalCurrent = parsed.reduce((s, h) => s + h.current, 0);
    const rows = parsed.map((h) => ({
      name: h.name,
      invested: h.invested,
      current: h.current,
      absReturn: ((h.current - h.invested) / h.invested) * 100,
      cagr: h.years > 0 ? (Math.pow(h.current / h.invested, 1 / h.years) - 1) * 100 : null,
    }));
    setResult({
      totalInvested,
      totalCurrent,
      absoluteReturn: ((totalCurrent - totalInvested) / totalInvested) * 100,
      rows,
    });
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">📂 Portfolio Return Calculator</h1>
        <p className="text-indigo-100 text-sm">Overall return and CAGR across all your holdings</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
          <span>Name</span><span>Invested (₹)</span><span>Current (₹)</span><span>Years (opt)</span><span />
        </div>
        {holdings.map((row, i) => (
          <div key={i} className="grid grid-cols-[2fr_1fr_1fr_1fr_auto] gap-2 items-center">
            <input value={row.name} onChange={(e) => update(i, "name", e.target.value)} placeholder="Stock / Fund"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <input type="number" value={row.invested} onChange={(e) => update(i, "invested", e.target.value)} placeholder="50000"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <input type="number" value={row.current} onChange={(e) => update(i, "current", e.target.value)} placeholder="75000"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <input type="number" value={row.years} onChange={(e) => update(i, "years", e.target.value)} placeholder="3"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <button onClick={() => removeRow(i)} disabled={holdings.length <= 1}
              className="text-gray-400 hover:text-red-500 text-lg leading-none">×</button>
          </div>
        ))}
        <button onClick={addRow} className="text-sm text-indigo-600 hover:underline">+ Add Holding</button>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 transition-colors">
          Calculate Returns
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-indigo-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Portfolio Summary</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-gray-700">₹{fmtCurr(result.totalInvested)}</div>
              <div className="text-xs text-gray-500 mt-1">Total Invested</div>
            </div>
            <div className="bg-indigo-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-indigo-700">₹{fmtCurr(result.totalCurrent)}</div>
              <div className="text-xs text-indigo-500 mt-1">Current Value</div>
            </div>
            <div className={`rounded-xl p-4 text-center ${result.absoluteReturn >= 0 ? "bg-green-50" : "bg-red-50"}`}>
              <div className={`text-xl font-bold ${result.absoluteReturn >= 0 ? "text-green-700" : "text-red-600"}`}>
                {result.absoluteReturn >= 0 ? "+" : ""}{fmt(result.absoluteReturn)}%
              </div>
              <div className={`text-xs mt-1 ${result.absoluteReturn >= 0 ? "text-green-500" : "text-red-400"}`}>Overall Return</div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-100 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-2 text-xs text-gray-500 font-medium">Holding</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Invested</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Current</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Return</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">CAGR</th>
                </tr>
              </thead>
              <tbody>
                {result.rows.map((row) => (
                  <tr key={row.name} className="border-t border-gray-50">
                    <td className="px-4 py-2 font-medium text-gray-800">{row.name}</td>
                    <td className="px-4 py-2 text-right text-gray-600">₹{fmtCurr(row.invested)}</td>
                    <td className="px-4 py-2 text-right text-gray-800">₹{fmtCurr(row.current)}</td>
                    <td className={`px-4 py-2 text-right font-medium ${row.absReturn >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {row.absReturn >= 0 ? "+" : ""}{fmt(row.absReturn)}%
                    </td>
                    <td className="px-4 py-2 text-right text-gray-500">
                      {row.cagr !== null ? `${fmt(row.cagr)}%` : "—"}
                    </td>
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
