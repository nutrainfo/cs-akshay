"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function CoastFIRECalculator() {
  const [fireNumber, setFireNumber] = useState("");
  const [currentAge, setCurrentAge] = useState("");
  const [retireAge, setRetireAge] = useState("");
  const [returnRate, setReturnRate] = useState("12");
  const [result, setResult] = useState<{
    coastNumber: number;
    yearsToGrow: number;
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const fn = parseFloat(fireNumber);
    const ca = parseFloat(currentAge);
    const ra = parseFloat(retireAge);
    const r = parseFloat(returnRate) / 100;
    if (!fn || !ca || !ra || !r || fn <= 0 || ca <= 0 || ra <= ca || r <= 0) {
      setError("Please enter valid values (retirement age must be greater than current age).");
      return;
    }
    const years = ra - ca;
    const coastNumber = fn / Math.pow(1 + r, years);
    setResult({ coastNumber, yearsToGrow: years });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-cyan-500 to-teal-500 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">⛵ Coast FIRE Calculator</h1>
        <p className="text-cyan-100 text-sm">The minimum portfolio today that grows to your FIRE number by retirement — without adding another rupee</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">FIRE Number (₹)</label>
          <input type="number" value={fireNumber} onChange={(e) => setFireNumber(e.target.value)} placeholder="e.g. 30000000"
            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />
          <p className="text-xs text-gray-400 mt-1">Use the FIRE calculator to find this number</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Current Age", val: currentAge, set: setCurrentAge, ph: "e.g. 30" },
            { label: "Target Retirement Age", val: retireAge, set: setRetireAge, ph: "e.g. 55" },
            { label: "Expected Annual Return (%)", val: returnRate, set: setReturnRate, ph: "e.g. 12" },
          ].map(({ label, val, set, ph }) => (
            <div key={label}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
              <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>
          ))}
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-cyan-600 text-white font-semibold py-3 rounded-xl hover:bg-cyan-700 transition-colors">
          Calculate Coast FIRE Number
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-cyan-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Result</h2>
          <div className="bg-cyan-50 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-cyan-700">₹{fmt(result.coastNumber)}</div>
            <div className="text-sm text-cyan-500 mt-1 font-medium">Your Coast FIRE Number</div>
          </div>
          <p className="text-sm text-gray-600">
            If you invest <strong>₹{fmt(result.coastNumber)}</strong> today and leave it untouched for{" "}
            <strong>{result.yearsToGrow} years</strong> at {returnRate}% p.a., it will grow to your FIRE number of{" "}
            <strong>₹{fmt(parseFloat(fireNumber))}</strong>.
          </p>
        </div>
      )}
    </div>
  );
}
