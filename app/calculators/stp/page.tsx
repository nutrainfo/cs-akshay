"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function STPCalculator() {
  const [lumpsum, setLumpsum] = useState("");
  const [monthlyTransfer, setMonthlyTransfer] = useState("");
  const [sourceRate, setSourceRate] = useState("");
  const [destRate, setDestRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState<{ destCorpus: number; sourceLeft: number; totalMonths: number } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const ls = parseFloat(lumpsum);
    const mt = parseFloat(monthlyTransfer);
    const sr = parseFloat(sourceRate) / 100 / 12;
    const dr = parseFloat(destRate) / 100 / 12;
    const n = parseFloat(years);
    if (!ls || !mt || !sr || !dr || !n || ls <= 0 || mt <= 0 || n <= 0) {
      setError("Please enter valid positive values.");
      return;
    }
    const months = Math.round(n * 12);
    let source = ls;
    let dest = 0;
    let transferred = 0;
    for (let m = 0; m < months; m++) {
      source = source * (1 + sr);
      const t = Math.min(mt, source);
      source -= t;
      transferred += t;
      dest = dest * (1 + dr) + t;
      if (source <= 0) { source = 0; }
    }
    setResult({ destCorpus: dest, sourceLeft: source, totalMonths: months });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-purple-600 to-violet-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">🔄 STP Calculator</h1>
        <p className="text-purple-100 text-sm">Systematic Transfer Plan — move money from a liquid/debt fund to an equity fund monthly</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        {[
          { label: "Lumpsum in Source Fund (₹)", val: lumpsum, set: setLumpsum, ph: "e.g. 1000000" },
          { label: "Monthly Transfer Amount (₹)", val: monthlyTransfer, set: setMonthlyTransfer, ph: "e.g. 20000" },
          { label: "Source Fund Annual Return (%)", val: sourceRate, set: setSourceRate, ph: "e.g. 7" },
          { label: "Destination Fund Annual Return (%)", val: destRate, set: setDestRate, ph: "e.g. 14" },
          { label: "STP Duration (Years)", val: years, set: setYears, ph: "e.g. 4" },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-purple-600 text-white font-semibold py-3 rounded-xl hover:bg-purple-700 transition-colors">
          Calculate STP
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-purple-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Results after {result.totalMonths} months</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-purple-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-purple-700">₹{fmt(result.destCorpus)}</div>
              <div className="text-xs text-purple-500 mt-1">Destination Fund Value</div>
            </div>
            <div className="bg-violet-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-violet-700">₹{fmt(result.sourceLeft)}</div>
              <div className="text-xs text-violet-500 mt-1">Source Fund Remaining</div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
            <p className="font-medium text-gray-800 mb-1">Total corpus</p>
            <p className="text-lg font-bold text-gray-900">₹{fmt(result.destCorpus + result.sourceLeft)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
