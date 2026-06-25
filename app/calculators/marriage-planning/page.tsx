"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function MarriagePlanningCalculator() {
  const [currentCost, setCurrentCost] = useState("");
  const [years, setYears] = useState("");
  const [inflation, setInflation] = useState("6");
  const [returnRate, setReturnRate] = useState("12");
  const [result, setResult] = useState<{
    futureCost: number;
    monthlySIP: number;
    totalInvested: number;
    gain: number;
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const cc = parseFloat(currentCost);
    const n = parseFloat(years);
    const inf = parseFloat(inflation) / 100;
    const ret = parseFloat(returnRate) / 100 / 12;
    if (!cc || !n || cc <= 0 || n <= 0) {
      setError("Please enter valid values.");
      return;
    }
    const months = n * 12;
    const futureCost = cc * Math.pow(1 + inf, n);
    const monthlySIP = futureCost * ret / ((Math.pow(1 + ret, months) - 1) * (1 + ret));
    const totalInvested = monthlySIP * months;
    setResult({ futureCost, monthlySIP, totalInvested, gain: futureCost - totalInvested });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">💍 Marriage Planning Calculator</h1>
        <p className="text-pink-100 text-sm">Save systematically for wedding expenses — your own or your child's</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        {[
          { label: "Estimated Current Cost (₹)", val: currentCost, set: setCurrentCost, ph: "e.g. 2000000" },
          { label: "Years Until Marriage", val: years, set: setYears, ph: "e.g. 8" },
          { label: "Inflation Rate (% p.a.)", val: inflation, set: setInflation, ph: "e.g. 6" },
          { label: "Expected Return (% p.a.)", val: returnRate, set: setReturnRate, ph: "e.g. 12" },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500" />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-pink-500 text-white font-semibold py-3 rounded-xl hover:bg-pink-600 transition-colors">
          Calculate
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-pink-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Marriage Fund Plan</h2>
          <div className="bg-pink-50 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-pink-700">₹{fmt(result.monthlySIP)}/mo</div>
            <div className="text-sm text-pink-500 mt-1 font-medium">Monthly SIP Required</div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-rose-50 rounded-xl p-4 text-center">
              <div className="text-lg font-bold text-rose-700">₹{fmt(result.futureCost)}</div>
              <div className="text-xs text-rose-500 mt-1">Future Cost</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-lg font-bold text-gray-700">₹{fmt(result.totalInvested)}</div>
              <div className="text-xs text-gray-500 mt-1">Total Invested</div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <div className="text-lg font-bold text-green-700">₹{fmt(result.gain)}</div>
              <div className="text-xs text-green-500 mt-1">Wealth Gained</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
