"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function GoalPlanningCalculator() {
  const [goalAmount, setGoalAmount] = useState("");
  const [currentSavings, setCurrentSavings] = useState("0");
  const [years, setYears] = useState("");
  const [returnRate, setReturnRate] = useState("12");
  const [result, setResult] = useState<{
    monthlySIP: number;
    shortfall: number;
    totalInvested: number;
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const g = parseFloat(goalAmount);
    const cs = parseFloat(currentSavings) || 0;
    const n = parseFloat(years);
    const r = parseFloat(returnRate) / 100 / 12;
    if (!g || !n || g <= 0 || n <= 0 || r <= 0) {
      setError("Please enter valid values.");
      return;
    }
    const months = n * 12;
    const fvOfCurrentSavings = cs * Math.pow(1 + r, months);
    const shortfall = Math.max(0, g - fvOfCurrentSavings);
    // SIP FV formula: SIP * ((1+r)^n - 1) / r * (1+r) = shortfall
    const monthlySIP = shortfall * r / ((Math.pow(1 + r, months) - 1) * (1 + r));
    setResult({ monthlySIP, shortfall, totalInvested: monthlySIP * months + cs });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">🎯 Goal Planning Calculator</h1>
        <p className="text-amber-100 text-sm">How much SIP do you need to reach any financial goal?</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        {[
          { label: "Goal Amount (₹)", val: goalAmount, set: setGoalAmount, ph: "e.g. 5000000" },
          { label: "Current Savings (₹)", val: currentSavings, set: setCurrentSavings, ph: "e.g. 200000" },
          { label: "Time to Goal (Years)", val: years, set: setYears, ph: "e.g. 10" },
          { label: "Expected Annual Return (%)", val: returnRate, set: setReturnRate, ph: "e.g. 12" },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-amber-500 text-white font-semibold py-3 rounded-xl hover:bg-amber-600 transition-colors">
          Calculate SIP
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-amber-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Your Goal Plan</h2>
          <div className="bg-amber-50 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-amber-700">₹{fmt(result.monthlySIP)}/mo</div>
            <div className="text-sm text-amber-500 mt-1 font-medium">Monthly SIP Required</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-yellow-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-yellow-700">₹{fmt(result.totalInvested)}</div>
              <div className="text-xs text-yellow-600 mt-1">Total Invested</div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-green-700">₹{fmt(parseFloat(goalAmount) - result.totalInvested)}</div>
              <div className="text-xs text-green-600 mt-1">Wealth Gained</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
