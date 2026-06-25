"use client";
import { useState } from "react";
import Link from "next/link";

function fmt(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
}

export default function ChildEducationCalculator() {
  const [currentCost, setCurrentCost] = useState("");
  const [childAge, setChildAge] = useState("");
  const [educationAge, setEducationAge] = useState("18");
  const [educationInflation, setEducationInflation] = useState("8");
  const [returnRate, setReturnRate] = useState("12");
  const [result, setResult] = useState<{
    futureCost: number;
    monthlySIP: number;
    years: number;
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const cc = parseFloat(currentCost);
    const ca = parseFloat(childAge);
    const ea = parseFloat(educationAge);
    const inf = parseFloat(educationInflation) / 100;
    const ret = parseFloat(returnRate) / 100 / 12;
    if (!cc || !ca || !ea || cc <= 0 || ea <= ca) {
      setError("Education age must be greater than child's current age.");
      return;
    }
    const years = ea - ca;
    const months = years * 12;
    const futureCost = cc * Math.pow(1 + inf, years);
    const monthlySIP = futureCost * ret / ((Math.pow(1 + ret, months) - 1) * (1 + ret));
    setResult({ futureCost, monthlySIP, years });
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Link href="/calculators" className="text-sm text-gray-400 hover:text-gray-600">← Calculators</Link>

      <div className="bg-gradient-to-r from-blue-600 to-sky-500 rounded-2xl p-7 text-white">
        <h1 className="text-2xl font-bold mb-1">🎓 Child Education Calculator</h1>
        <p className="text-blue-100 text-sm">Plan for your child's higher education expenses with education inflation</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-4">
        {[
          { label: "Current Education Cost (₹)", val: currentCost, set: setCurrentCost, ph: "e.g. 2000000" },
          { label: "Child's Current Age", val: childAge, set: setChildAge, ph: "e.g. 5" },
          { label: "Age of Education (Years)", val: educationAge, set: setEducationAge, ph: "e.g. 18" },
          { label: "Education Inflation Rate (%)", val: educationInflation, set: setEducationInflation, ph: "e.g. 8" },
          { label: "Expected Investment Return (%)", val: returnRate, set: setReturnRate, ph: "e.g. 12" },
        ].map(({ label, val, set, ph }) => (
          <div key={label}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input type="number" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        ))}

        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button onClick={calculate}
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition-colors">
          Calculate
        </button>
      </div>

      {result && (
        <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Education Plan</h2>
          <div className="bg-blue-50 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-blue-700">₹{fmt(result.monthlySIP)}/mo</div>
            <div className="text-sm text-blue-500 mt-1 font-medium">Monthly SIP Required</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-sky-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-sky-700">₹{fmt(result.futureCost)}</div>
              <div className="text-xs text-sky-500 mt-1">Future Education Cost</div>
            </div>
            <div className="bg-indigo-50 rounded-xl p-4 text-center">
              <div className="text-xl font-bold text-indigo-700">{result.years} yrs</div>
              <div className="text-xs text-indigo-500 mt-1">Time to save</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
