"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

type AssetClass = { name: string; pct: string };

export default function PortfolioAllocationCalculator() {
  const [totalValue, setTotalValue] = useState("");
  const [assets, setAssets] = useState<AssetClass[]>([
    { name: "Equity", pct: "60" },
    { name: "Debt", pct: "25" },
    { name: "Gold", pct: "10" },
    { name: "Cash", pct: "5" },
  ]);
  const [result, setResult] = useState<{ name: string; pct: number; amount: number }[] | null>(null);
  const [error, setError] = useState("");

  function addAsset() { setAssets((a) => [...a, { name: "", pct: "" }]); }
  function removeAsset(i: number) { setAssets((a) => a.filter((_, idx) => idx !== i)); }
  function update(i: number, key: keyof AssetClass, v: string) {
    setAssets((a) => a.map((row, idx) => (idx === i ? { ...row, [key]: v } : row)));
  }

  function calculate() {
    setError("");
    const tv = parseFloat(totalValue);
    if (!tv || tv <= 0) { setError("Enter a valid portfolio value."); return; }
    const parsed = assets.map((a) => ({ name: a.name || "Asset", pct: parseFloat(a.pct) }));
    if (parsed.some((a) => isNaN(a.pct) || a.pct < 0)) { setError("All percentages must be non-negative numbers."); return; }
    const totalPct = parsed.reduce((s, a) => s + a.pct, 0);
    if (Math.abs(totalPct - 100) > 0.01) { setError(`Percentages must sum to 100% (currently ${totalPct.toFixed(1)}%).`); return; }
    setResult(parsed.map((a) => ({ name: a.name, pct: a.pct, amount: (a.pct / 100) * tv })));
  }

  const pctSum = assets.reduce((s, a) => s + (parseFloat(a.pct) || 0), 0);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">🥧 Portfolio Allocation Calculator</h1>
        <p className="text-orange-100 text-sm">Split your portfolio into asset classes based on target allocation %</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Total Portfolio Value (₹)</label>
          <input type="number" value={totalValue} onChange={(e) => setTotalValue(e.target.value)} placeholder="e.g. 1000000"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
        </div>

        <div className="grid grid-cols-[2fr_1fr_auto] gap-2 text-xs font-medium text-gray-500 uppercase tracking-wide">
          <span>Asset Class</span><span>Allocation (%)</span><span />
        </div>
        {assets.map((row, i) => (
          <div key={i} className="grid grid-cols-[2fr_1fr_auto] gap-2 items-center">
            <input value={row.name} onChange={(e) => update(i, "name", e.target.value)} placeholder="e.g. Equity"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
            <input type="number" value={row.pct} onChange={(e) => update(i, "pct", e.target.value)} placeholder="e.g. 60"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
            <button onClick={() => removeAsset(i)} disabled={assets.length <= 1}
              className="text-gray-400 hover:text-red-500 text-lg leading-none">×</button>
          </div>
        ))}
        <div className="flex justify-between items-center">
          <button onClick={addAsset} className="text-sm text-orange-600 hover:underline">+ Add Asset Class</button>
          <span className={`text-xs font-medium ${Math.abs(pctSum - 100) < 0.01 ? "text-green-600" : "text-red-500"}`}>
            Total: {pctSum.toFixed(1)}%
          </span>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-orange-500 text-white font-semibold py-3 rounded-xl hover:bg-orange-600 transition-colors">
          Calculate Allocation
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-orange-100 shadow-sm p-6 space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">Allocation Breakdown</h2>
          {result.map(({ name, pct, amount }) => (
            <div key={name} className="flex items-center gap-3">
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-800">{name}</span>
                  <span className="text-gray-600">{pct}% — ₹{fmt(amount)}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-400 rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
