"use client";
import { useState } from "react";
import { subjects } from "@/lib/syllabus";

type Level = "beginner" | "intermediate" | "advanced";

interface Explanation {
  concept: string;
  level: string;
  explanation: string;
  keyPoints: string[];
  example: string;
  examAngle: string;
  relatedConcepts: string[];
  memoryTrick: string;
}

export default function ExplainPage() {
  const [concept, setConcept] = useState("");
  const [subject, setSubject] = useState(subjects[0].id);
  const [level, setLevel] = useState<Level>("intermediate");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Explanation | null>(null);
  const [history, setHistory] = useState<{ concept: string; level: string }[]>([]);

  const subjectName = subjects.find((s) => s.id === subject)?.name || "";

  const explain = async () => {
    if (!concept.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ concept, subject: subjectName, level }),
      });
      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let text = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
      }
      const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      const parsed = JSON.parse(cleaned);
      setResult(parsed);
      setHistory((p) => [{ concept, level }, ...p.slice(0, 9)]);
    } catch {
      alert("Could not generate explanation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const levels: { key: Level; label: string; desc: string }[] = [
    { key: "beginner", label: "Beginner", desc: "Simple language, analogies, zero prior knowledge assumed" },
    { key: "intermediate", label: "Intermediate", desc: "Key provisions and significance, moderate depth" },
    { key: "advanced", label: "Advanced", desc: "Section numbers, exceptions, case laws, exam-oriented" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Doubt Solver</h1>
        <p className="text-gray-500 text-sm">Ask anything about any CS Executive concept — get an exam-oriented explanation</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Concept / Topic / Doubt *</label>
            <input
              type="text"
              placeholder="e.g. Section 184 Companies Act, Input Tax Credit, Insider Trading"
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && explain()}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Subject Context</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              {subjects.map((s) => <option key={s.id} value={s.id}>{s.shortName} – {s.name}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Explanation Level</label>
          <div className="grid grid-cols-3 gap-3">
            {levels.map(({ key, label, desc }) => (
              <button
                key={key}
                onClick={() => setLevel(key)}
                className={`text-left p-4 rounded-xl border-2 transition-all ${
                  level === key ? "border-indigo-400 bg-indigo-50" : "border-gray-100 hover:border-indigo-200"
                }`}
              >
                <div className={`font-semibold text-sm mb-1 ${level === key ? "text-indigo-700" : "text-gray-700"}`}>{label}</div>
                <div className="text-xs text-gray-400">{desc}</div>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={explain}
          disabled={loading || !concept.trim()}
          className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60"
        >
          {loading ? "Generating Explanation…" : "Explain This Concept"}
        </button>
      </div>

      {/* History */}
      {history.length > 0 && !result && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Recent Searches</div>
          <div className="flex flex-wrap gap-2">
            {history.map((h, i) => (
              <button key={i} onClick={() => { setConcept(h.concept); setLevel(h.level as Level); }} className="text-xs bg-gray-100 hover:bg-indigo-50 hover:text-indigo-700 text-gray-600 px-3 py-1.5 rounded-lg transition-colors">
                {h.concept}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
          <div className="inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-gray-500 text-sm">Generating <strong>{level}</strong> explanation for <strong>{concept}</strong>…</p>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">{result.concept}</h2>
                <div className="text-xs text-indigo-600 font-semibold uppercase tracking-wide mt-1">{result.level} Level · {subjectName}</div>
              </div>
              <button onClick={() => setResult(null)} className="text-gray-400 hover:text-gray-600 text-sm">New Question</button>
            </div>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{result.explanation}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 mb-3 text-sm flex items-center gap-2">🎯 Key Points</h3>
              <ul className="space-y-2">
                {result.keyPoints?.map((p, i) => (
                  <li key={i} className="flex gap-2 text-sm text-gray-700"><span className="text-indigo-500 font-bold">{i + 1}.</span>{p}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="bg-blue-50 rounded-xl border border-blue-100 p-5">
                <h3 className="font-bold text-blue-800 mb-2 text-sm">📌 Real-World Example</h3>
                <p className="text-sm text-blue-700">{result.example}</p>
              </div>
              <div className="bg-purple-50 rounded-xl border border-purple-100 p-5">
                <h3 className="font-bold text-purple-800 mb-2 text-sm">🧠 Memory Trick</h3>
                <p className="text-sm text-purple-700 italic">{result.memoryTrick}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-xl border border-green-100 p-5">
              <h3 className="font-bold text-green-800 mb-2 text-sm">📝 Exam Angle</h3>
              <p className="text-sm text-green-700">{result.examAngle}</p>
            </div>
            <div className="bg-orange-50 rounded-xl border border-orange-100 p-5">
              <h3 className="font-bold text-orange-800 mb-3 text-sm">🔗 Related Concepts</h3>
              <div className="flex flex-wrap gap-2">
                {result.relatedConcepts?.map((c, i) => (
                  <button key={i} onClick={() => { setConcept(c); setResult(null); }} className="text-xs bg-white text-orange-700 border border-orange-200 px-3 py-1.5 rounded-lg hover:bg-orange-100 transition-colors">{c}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => { setLevel("beginner"); explain(); }}
              className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Explain Simpler
            </button>
            <button
              onClick={() => { setLevel("advanced"); explain(); }}
              className="flex-1 py-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition-colors"
            >
              Go Deeper (Advanced)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
