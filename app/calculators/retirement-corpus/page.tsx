"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function RetirementCorpusCalculator() {
  const [currentAge, setCurrentAge] = useState("");
  const [retireAge, setRetireAge] = useState("");
  const [lifeExp, setLifeExp] = useState("");
  const [monthlyExpense, setMonthlyExpense] = useState("");
  const [inflation, setInflation] = useState("6");
  const [postReturnRate, setPostReturnRate] = useState("8");
  const [result, setResult] = useState<{
    inflatedExpense: number;
    corpus: number;
    yearsToRetire: number;
    retirementYears: number;
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const ca = parseFloat(currentAge);
    const ra = parseFloat(retireAge);
    const le = parseFloat(lifeExp);
    const me = parseFloat(monthlyExpense);
    const inf = parseFloat(inflation) / 100;
    const ret = parseFloat(postReturnRate) / 100;

    if (!ca || !ra || !le || !me || ca <= 0 || ra <= ca || le <= ra) {
      setError("Please enter valid ages (current < retirement < life expectancy).");
      return;
    }
    const yearsToRetire = ra - ca;
    const retirementYears = le - ra;
    // Monthly expense at retirement (inflation-adjusted)
    const inflatedMonthlyExpense = me * Math.pow(1 + inf, yearsToRetire);
    const annualExpense = inflatedMonthlyExpense * 12;
    // Corpus = PV of annuity (real rate = (1+r)/(1+inf) - 1)
    const realRate = (1 + ret) / (1 + inf) - 1;
    let corpus: number;
    if (Math.abs(realRate) < 0.0001) {
      corpus = annualExpense * retirementYears;
    } else {
      corpus = annualExpense * (1 - Math.pow(1 + realRate, -retirementYears)) / realRate;
    }
    setResult({ inflatedExpense: inflatedMonthlyExpense, corpus, yearsToRetire, retirementYears });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">🏖️ Retirement Corpus Calculator</h1>
        <p className="text-teal-100 text-sm">How much corpus do you need to retire comfortably?</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Current Age", val: currentAge, set: setCurrentAge, ph: "e.g. 30" },
            { label: "Retirement Age", val: retireAge, set: setRetireAge, ph: "e.g. 60" },
            { label: "Life Expectancy", val: lifeExp, set: setLifeExp, ph: "e.g. 85" },
            { label: "Monthly Expenses (₹)", val: monthlyExpense, set: setMonthlyExpense, ph: "e.g. 50000" },
            { label: "Inflation Rate (%)", val: inflation, set: setInflation, ph: "e.g. 6" },
            { label: "Post-Retirement Return (%)", val: postReturnRate, set: setPostReturnRate, ph: "e.g. 8" },
          ].map(({ label, val, set, ph }) => (
            <div key={label}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
          ))}
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-teal-600 text-white font-semibold py-3 rounded-xl hover:bg-teal-700 transition-colors">
          Calculate Corpus
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-teal-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Retirement Plan</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-teal-50 rounded-xl p-4 text-center col-span-2">
              <div className="text-3xl font-bold text-teal-700">₹{fmt(result.corpus)}</div>
              <div className="text-sm text-teal-500 mt-1 font-medium">Corpus Required at Retirement</div>
            </div>
            <div className="bg-cyan-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-cyan-700">₹{fmt(result.inflatedExpense)}/mo</div>
              <div className="text-xs text-cyan-500 mt-1">Inflation-adjusted expenses at retirement</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-gray-700">{result.retirementYears} yrs</div>
              <div className="text-xs text-gray-500 mt-1">Retirement duration</div>
            </div>
          </div>
          <p className="text-xs text-gray-400">
            Based on real return rate (post-retirement return adjusted for inflation). Start building your corpus with a SIP goal planner.
          </p>
        </div>
      )}
    </div>
  );
}
