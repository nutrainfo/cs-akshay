"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function FinancialFreedomCalculator() {
  const [monthlyExpense, setMonthlyExpense] = useState("");
  const [inflation, setInflation] = useState("6");
  const [returnRate, setReturnRate] = useState("10");
  const [years, setYears] = useState("");
  const [result, setResult] = useState<{
    corpus: number;
    inflatedMonthly: number;
    passiveMonthly: number;
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const me = parseFloat(monthlyExpense);
    const inf = parseFloat(inflation) / 100;
    const ret = parseFloat(returnRate) / 100;
    const n = parseFloat(years) || 0;

    if (!me || me <= 0 || ret <= 0) {
      setError("Please enter valid monthly expenses and return rate.");
      return;
    }

    const inflatedMonthly = me * Math.pow(1 + inf, n);
    const annualExpense = inflatedMonthly * 12;
    // Corpus to generate this perpetually: Expense / (Return - Inflation)
    const realReturn = ret - inf;
    const corpus = realReturn > 0
      ? annualExpense / realReturn
      : annualExpense * 25; // fallback: 25x (4% SWR)

    setResult({
      corpus,
      inflatedMonthly,
      passiveMonthly: (corpus * ret) / 12,
    });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">🦅 Financial Freedom Calculator</h1>
        <p className="text-violet-100 text-sm">The corpus needed to live off passive income forever — without touching the principal</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        {[
          { label: "Monthly Expenses Today (₹)", val: monthlyExpense, set: setMonthlyExpense, ph: "e.g. 60000" },
          { label: "Inflation Rate (% p.a.)", val: inflation, set: setInflation, ph: "e.g. 6" },
          { label: "Expected Return on Corpus (% p.a.)", val: returnRate, set: setReturnRate, ph: "e.g. 10" },
          { label: "Years Until You Need Freedom", val: years, set: setYears, ph: "e.g. 10 (0 = now)" },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500" />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-violet-600 text-white font-semibold py-3 rounded-xl hover:bg-violet-700 transition-colors">
          Calculate
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-violet-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Your Freedom Number</h2>
          <div className="bg-violet-50 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-violet-700">₹{fmt(result.corpus)}</div>
            <div className="text-sm text-violet-500 mt-1 font-medium">Total Corpus Required</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-purple-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-purple-700">₹{fmt(result.inflatedMonthly)}/mo</div>
              <div className="text-xs text-purple-500 mt-1">Inflation-adjusted expenses</div>
            </div>
            <div className="bg-indigo-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-indigo-700">₹{fmt(result.passiveMonthly)}/mo</div>
              <div className="text-xs text-indigo-500 mt-1">Passive income from corpus</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
