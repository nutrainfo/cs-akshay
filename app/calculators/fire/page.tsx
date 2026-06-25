"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function FIRECalculator() {
  const [annualExpense, setAnnualExpense] = useState("");
  const [swr, setSwr] = useState("4");
  const [currentSavings, setCurrentSavings] = useState("");
  const [annualSavings, setAnnualSavings] = useState("");
  const [returnRate, setReturnRate] = useState("12");
  const [result, setResult] = useState<{
    fireNumber: number;
    yearsToFIRE: number;
    currentAge?: number;
  } | null>(null);
  const [currentAge, setCurrentAge] = useState("");
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const ae = parseFloat(annualExpense);
    const sw = parseFloat(swr) / 100;
    const cs = parseFloat(currentSavings) || 0;
    const as_ = parseFloat(annualSavings);
    const r = parseFloat(returnRate) / 100;

    if (!ae || !sw || !as_ || ae <= 0 || sw <= 0 || as_ <= 0 || r <= 0) {
      setError("Please fill in all required fields with positive values.");
      return;
    }

    const fireNumber = ae / sw;
    // Find years: cs*(1+r)^n + as_*((1+r)^n - 1)/r >= fireNumber
    let years = 0;
    let portfolio = cs;
    while (portfolio < fireNumber && years < 100) {
      portfolio = portfolio * (1 + r) + as_;
      years++;
    }
    const age = parseFloat(currentAge);
    setResult({ fireNumber, yearsToFIRE: years, currentAge: age > 0 ? age : undefined });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">🔥 FIRE Calculator</h1>
        <p className="text-red-100 text-sm">Financial Independence, Retire Early — calculate your FIRE number and timeline</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Annual Expenses (₹)", val: annualExpense, set: setAnnualExpense, ph: "e.g. 600000" },
            { label: "Safe Withdrawal Rate (%)", val: swr, set: setSwr, ph: "e.g. 4" },
            { label: "Current Savings/Portfolio (₹)", val: currentSavings, set: setCurrentSavings, ph: "e.g. 1000000" },
            { label: "Annual Savings (₹)", val: annualSavings, set: setAnnualSavings, ph: "e.g. 300000" },
            { label: "Expected Annual Return (%)", val: returnRate, set: setReturnRate, ph: "e.g. 12" },
            { label: "Current Age (optional)", val: currentAge, set: setCurrentAge, ph: "e.g. 30" },
          ].map(({ label, val, set, ph }) => (
            <div key={label}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
            </div>
          ))}
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-red-500 text-white font-semibold py-3 rounded-xl hover:bg-red-600 transition-colors">
          Calculate FIRE
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-red-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Your FIRE Plan</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-red-50 rounded-xl p-4 text-center col-span-2">
              <div className="text-3xl font-bold text-red-600">₹{fmt(result.fireNumber)}</div>
              <div className="text-sm text-red-400 mt-1 font-medium">Your FIRE Number</div>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-orange-700">{result.yearsToFIRE} yrs</div>
              <div className="text-xs text-orange-500 mt-1">Years to reach FIRE</div>
            </div>
            {result.currentAge && (
              <div className="bg-amber-50 rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-amber-700">Age {result.currentAge + result.yearsToFIRE}</div>
                <div className="text-xs text-amber-500 mt-1">FIRE age</div>
              </div>
            )}
          </div>
          <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500">
            FIRE Number = Annual Expenses ÷ Safe Withdrawal Rate ({swr}%). The SWR of 4% is based on the Trinity Study.
          </div>
        </div>
      )}
    </div>
  );
}
