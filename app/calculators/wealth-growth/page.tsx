"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function WealthGrowthCalculator() {
  const [lumpsum, setLumpsum] = useState("0");
  const [monthlySIP, setMonthlySIP] = useState("");
  const [returnRate, setReturnRate] = useState("12");
  const [years, setYears] = useState("");
  const [rows, setRows] = useState<{ year: number; invested: number; value: number }[]>([]);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const ls = parseFloat(lumpsum) || 0;
    const sip = parseFloat(monthlySIP) || 0;
    const r = parseFloat(returnRate) / 100 / 12;
    const n = parseFloat(years);
    if ((!ls && !sip) || !r || !n || n <= 0) {
      setError("Please enter a lumpsum or monthly SIP, return rate, and years.");
      return;
    }
    const data: { year: number; invested: number; value: number }[] = [];
    let invested = ls;
    let value = ls;
    for (let yr = 1; yr <= n; yr++) {
      for (let m = 0; m < 12; m++) {
        value = value * (1 + r) + sip;
        invested += sip;
      }
      data.push({ year: yr, invested, value });
    }
    setRows(data);
  }

  const last = rows[rows.length - 1];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">🌱 Wealth Growth Calculator</h1>
        <p className="text-green-100 text-sm">Year-by-year growth combining lumpsum investment with monthly SIPs</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        {[
          { label: "Lumpsum Investment (₹)", val: lumpsum, set: setLumpsum, ph: "e.g. 100000 (0 if none)" },
          { label: "Monthly SIP (₹)", val: monthlySIP, set: setMonthlySIP, ph: "e.g. 10000 (0 if none)" },
          { label: "Expected Annual Return (%)", val: returnRate, set: setReturnRate, ph: "e.g. 12" },
          { label: "Investment Period (Years)", val: years, set: setYears, ph: "e.g. 20" },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-green-600 text-white font-semibold py-3 rounded-xl hover:bg-green-700 transition-colors">
          Calculate
        </button>
      </div>

      {rows.length > 0 && last && (
        <div className="bg-white rounded-xl border border-green-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Wealth Growth Summary</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-lg font-bold text-gray-700">₹{fmt(last.invested)}</div>
              <div className="text-xs text-gray-500 mt-1">Total Invested</div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <div className="text-lg font-bold text-green-700">₹{fmt(last.value - last.invested)}</div>
              <div className="text-xs text-green-500 mt-1">Wealth Gained</div>
            </div>
            <div className="bg-teal-50 rounded-xl p-4 text-center">
              <div className="text-lg font-bold text-teal-700">₹{fmt(last.value)}</div>
              <div className="text-xs text-teal-500 mt-1">Final Value</div>
            </div>
          </div>

          <div className="max-h-56 overflow-y-auto rounded-lg border border-gray-100">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="text-left px-4 py-2 text-xs text-gray-500 font-medium">Year</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Invested (₹)</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Value (₹)</th>
                  <th className="text-right px-4 py-2 text-xs text-gray-500 font-medium">Gain (₹)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ year, invested, value }) => (
                  <tr key={year} className="border-t border-gray-50">
                    <td className="px-4 py-2 text-gray-600">{year}</td>
                    <td className="px-4 py-2 text-right text-gray-600">₹{fmt(invested)}</td>
                    <td className="px-4 py-2 text-right font-medium text-teal-700">₹{fmt(value)}</td>
                    <td className="px-4 py-2 text-right text-green-600">₹{fmt(value - invested)}</td>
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
