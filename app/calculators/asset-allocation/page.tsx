"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

const riskProfiles = [
  { label: "Conservative", equity: 20, debt: 65, gold: 10, cash: 5 },
  { label: "Moderate", equity: 50, debt: 35, gold: 10, cash: 5 },
  { label: "Aggressive", equity: 70, debt: 20, gold: 7, cash: 3 },
  { label: "Very Aggressive", equity: 85, debt: 10, gold: 5, cash: 0 },
];

export default function AssetAllocationCalculator() {
  const [age, setAge] = useState("");
  const [risk, setRisk] = useState("Moderate");
  const [portfolioValue, setPortfolioValue] = useState("");
  const [result, setResult] = useState<{
    equity: number; debt: number; gold: number; cash: number;
    amounts: { equity: number; debt: number; gold: number; cash: number };
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const a = parseFloat(age);
    const pv = parseFloat(portfolioValue) || 0;
    if (!a || a <= 0 || a > 100) { setError("Enter a valid age."); return; }

    const profile = riskProfiles.find((p) => p.label === risk) ?? riskProfiles[1];
    // Age-based adjustment: reduce equity by 1% for every year above 30
    const ageAdj = Math.max(0, a - 30);
    let equity = Math.max(5, profile.equity - ageAdj);
    const cash = profile.cash;
    const gold = profile.gold;
    const debt = Math.max(0, 100 - equity - gold - cash);
    // Normalize
    const total = equity + debt + gold + cash;
    equity = Math.round((equity / total) * 100);
    const debtFinal = 100 - equity - gold - cash;

    setResult({
      equity,
      debt: debtFinal,
      gold,
      cash,
      amounts: {
        equity: (equity / 100) * pv,
        debt: (debtFinal / 100) * pv,
        gold: (gold / 100) * pv,
        cash: (cash / 100) * pv,
      },
    });
  }

  const allocationBars = result
    ? [
        { label: "Equity", pct: result.equity, color: "bg-blue-500", textColor: "text-blue-700", bg: "bg-blue-50" },
        { label: "Debt", pct: result.debt, color: "bg-indigo-500", textColor: "text-indigo-700", bg: "bg-indigo-50" },
        { label: "Gold", pct: result.gold, color: "bg-yellow-400", textColor: "text-yellow-700", bg: "bg-yellow-50" },
        { label: "Cash", pct: result.cash, color: "bg-gray-400", textColor: "text-gray-700", bg: "bg-gray-50" },
      ]
    : [];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">⚖️ Asset Allocation Calculator</h1>
        <p className="text-purple-100 text-sm">Recommended equity / debt / gold split based on age and risk tolerance</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Your Age</label>
          <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="e.g. 32"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Risk Profile</label>
          <div className="grid grid-cols-2 gap-2">
            {riskProfiles.map((p) => (
              <button key={p.label}
                onClick={() => setRisk(p.label)}
                className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                  risk === p.label
                    ? "bg-purple-600 text-white border-purple-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-purple-300"
                }`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Portfolio Value (₹) — optional</label>
          <input type="number" value={portfolioValue} onChange={(e) => setPortfolioValue(e.target.value)} placeholder="e.g. 1000000"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-purple-600 text-white font-semibold py-3 rounded-xl hover:bg-purple-700 transition-colors">
          Get Recommended Allocation
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-purple-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Recommended Allocation</h2>
          <div className="flex h-6 rounded-full overflow-hidden gap-0.5">
            {allocationBars.map((b) => (
              <div key={b.label} className={`${b.color}`} style={{ width: `${b.pct}%` }} title={`${b.label}: ${b.pct}%`} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {allocationBars.map((b) => (
              <div key={b.label} className={`${b.bg} rounded-xl p-4`}>
                <div className={`text-xl font-bold ${b.textColor}`}>{b.pct}%</div>
                <div className="text-xs text-gray-500 mt-0.5">{b.label}</div>
                {parseFloat(portfolioValue) > 0 && (
                  <div className="text-xs font-medium text-gray-700 mt-1">
                    ₹{fmt(result.amounts[b.label.toLowerCase() as keyof typeof result.amounts])}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400">
            Age-adjusted allocation: base {risk} profile, reduced by 1% equity per year above age 30.
          </p>
        </div>
      )}
    </div>
  );
}
