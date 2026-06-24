"use client";
import { useState } from "react";
import { subjects } from "@/lib/syllabus";
import type { MockTest, Question } from "@/lib/types";

type Stage = "setup" | "generating" | "test" | "results";
type Difficulty = "easy" | "medium" | "hard";

export default function MockTestPage() {
  const [stage, setStage] = useState<Stage>("setup");
  const [selectedSubject, setSelectedSubject] = useState(subjects[0].id);
  const [selectedChapter, setSelectedChapter] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [test, setTest] = useState<MockTest | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [results, setResults] = useState<{ q: Question; userAns: string; correct: boolean }[]>([]);
  const [score, setScore] = useState(0);

  const subject = subjects.find((s) => s.id === selectedSubject);
  const chapter = subject?.chapters.find((c) => c.id === selectedChapter);
  const topic = chapter?.topics.find((t) => t.id === selectedTopic);

  const generateTest = async () => {
    if (!subject) return;
    setStage("generating");

    try {
      const res = await fetch("/api/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subject.name,
          chapter: chapter?.name || "All Chapters",
          topic: topic?.name || "All Topics",
          difficulty,
        }),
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
      const parsed: MockTest = JSON.parse(cleaned);
      setTest(parsed);
      setTimeLeft(parsed.duration * 60);
      setStage("test");
    } catch {
      setStage("setup");
      alert("Failed to generate test. Please try again.");
    }
  };

  const submitTest = () => {
    if (!test) return;
    let total = 0;
    const res = test.questions.map((q) => {
      const userAns = answers[q.id] || "";
      const correct = q.type === "mcq"
        ? userAns.trim().toLowerCase() === q.answer.trim().toLowerCase().slice(0, userAns.length).trim().toLowerCase()
        : true;
      if (correct && q.type === "mcq") total += q.marks;
      return { q, userAns, correct };
    });
    setResults(res);
    setScore(total);
    setStage("results");
  };

  if (stage === "setup") {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Mock Test Generator</h1>
          <p className="text-gray-500">Generate a customized exam-pattern mock test for any topic</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
            <select
              value={selectedSubject}
              onChange={(e) => { setSelectedSubject(e.target.value); setSelectedChapter(""); setSelectedTopic(""); }}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.shortName} – {s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Chapter (optional)</label>
            <select
              value={selectedChapter}
              onChange={(e) => { setSelectedChapter(e.target.value); setSelectedTopic(""); }}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              <option value="">All Chapters</option>
              {subject?.chapters.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {selectedChapter && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Topic (optional)</label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
              >
                <option value="">All Topics</option>
                {chapter?.topics.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Difficulty Level</label>
            <div className="grid grid-cols-3 gap-3">
              {(["easy", "medium", "hard"] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`py-3 rounded-xl font-semibold text-sm capitalize border-2 transition-all ${
                    difficulty === d
                      ? d === "easy" ? "bg-green-50 border-green-400 text-green-700"
                        : d === "medium" ? "bg-yellow-50 border-yellow-400 text-yellow-700"
                        : "bg-red-50 border-red-400 text-red-700"
                      : "border-gray-100 text-gray-500 hover:border-gray-200"
                  }`}
                >
                  {d === "easy" ? "🟢 Easy" : d === "medium" ? "🟡 Medium" : "🔴 Hard"}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-indigo-50 rounded-xl p-4 text-sm text-indigo-700">
            <div className="font-semibold mb-1">Test will include:</div>
            <div className="space-y-1 text-indigo-600">
              <div>• 10 MCQs (1 mark each) = 10 marks</div>
              <div>• {difficulty === "easy" ? "3" : difficulty === "medium" ? "4" : "5"} Short Questions (3-5 marks)</div>
              <div>• {difficulty === "easy" ? "1" : difficulty === "medium" ? "2" : "3"} Long Questions (8-15 marks)</div>
              <div className="font-semibold text-indigo-700 mt-1">ICSI Exam Pattern</div>
            </div>
          </div>

          <button
            onClick={generateTest}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
          >
            Generate Mock Test
          </button>
        </div>
      </div>
    );
  }

  if (stage === "generating") {
    return (
      <div className="max-w-2xl mx-auto flex flex-col items-center justify-center py-24 space-y-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <h2 className="text-xl font-bold text-gray-900">Generating Your Mock Test</h2>
        <p className="text-gray-500 text-sm">AI is creating an ICSI-pattern test for {subject?.shortName}…</p>
      </div>
    );
  }

  if (stage === "test" && test) {
    const mcqs = test.questions.filter((q) => q.type === "mcq");
    const shorts = test.questions.filter((q) => q.type === "short");
    const longs = test.questions.filter((q) => q.type === "long");

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900">{test.title}</h2>
            <div className="text-sm text-gray-500 mt-0.5">Total Marks: {test.totalMarks} · Duration: {test.duration} min</div>
          </div>
          <button
            onClick={submitTest}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-indigo-700 transition-colors"
          >
            Submit Test
          </button>
        </div>

        {mcqs.length > 0 && (
          <Section title="Section A – Multiple Choice Questions" subtitle="1 Mark each">
            {mcqs.map((q, i) => (
              <QuestionBlock key={q.id} q={q} index={i + 1} answer={answers[q.id] || ""} onAnswer={(a) => setAnswers((p) => ({ ...p, [q.id]: a }))} />
            ))}
          </Section>
        )}

        {shorts.length > 0 && (
          <Section title="Section B – Short Answer Questions" subtitle="3-5 Marks each">
            {shorts.map((q, i) => (
              <QuestionBlock key={q.id} q={q} index={i + 1} answer={answers[q.id] || ""} onAnswer={(a) => setAnswers((p) => ({ ...p, [q.id]: a }))} />
            ))}
          </Section>
        )}

        {longs.length > 0 && (
          <Section title="Section C – Long Answer Questions" subtitle="8-15 Marks each">
            {longs.map((q, i) => (
              <QuestionBlock key={q.id} q={q} index={i + 1} answer={answers[q.id] || ""} onAnswer={(a) => setAnswers((p) => ({ ...p, [q.id]: a }))} />
            ))}
          </Section>
        )}

        <button
          onClick={submitTest}
          className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
        >
          Submit Test & View Results
        </button>
      </div>
    );
  }

  if (stage === "results" && test) {
    const mcqResults = results.filter((r) => r.q.type === "mcq");
    const mcqScore = mcqResults.filter((r) => r.correct).length;
    const pct = Math.round((score / (mcqResults.length)) * 100) || 0;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className={`rounded-xl p-8 text-center text-white ${pct >= 60 ? "bg-gradient-to-r from-green-500 to-teal-500" : "bg-gradient-to-r from-orange-500 to-red-500"}`}>
          <div className="text-5xl font-bold mb-2">{mcqScore}/{mcqResults.length}</div>
          <div className="text-lg opacity-90">MCQ Score (Objective Section)</div>
          <div className="text-2xl font-semibold mt-2">
            {pct >= 80 ? "Excellent!" : pct >= 60 ? "Good Work!" : "Keep Practicing!"}
          </div>
          <div className="mt-2 opacity-80 text-sm">Subjective answers shown below for self-evaluation</div>
        </div>

        <div className="space-y-4">
          {results.map((r, i) => (
            <div key={r.q.id} className={`bg-white rounded-xl border shadow-sm p-5 ${r.q.type === "mcq" ? (r.correct ? "border-green-200" : "border-red-200") : "border-gray-100"}`}>
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <span className="text-xs font-bold text-gray-400 mr-2">Q{i + 1}.</span>
                  <span className="text-sm font-medium text-gray-900">{r.q.question}</span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-semibold">{r.q.marks}M</span>
                  {r.q.type === "mcq" && (
                    <span className={`text-xs font-bold ${r.correct ? "text-green-600" : "text-red-600"}`}>
                      {r.correct ? "✓ Correct" : "✗ Wrong"}
                    </span>
                  )}
                </div>
              </div>
              {r.userAns && (
                <div className="text-xs text-gray-500 mb-2 bg-gray-50 rounded-lg p-3">
                  <strong>Your Answer:</strong> {r.userAns}
                </div>
              )}
              <div className="text-xs text-green-800 bg-green-50 rounded-xl p-3 border border-green-100">
                <strong>Model Answer:</strong> {r.q.answer}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => { setStage("setup"); setTest(null); setAnswers({}); setResults([]); }}
          className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
        >
          Take Another Test
        </button>
      </div>
    );
  }

  return null;
}

function Section({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 space-y-3">
      <div>
        <h3 className="font-bold text-gray-900">{title}</h3>
        <div className="text-xs text-gray-500">{subtitle}</div>
      </div>
      {children}
    </div>
  );
}

function QuestionBlock({ q, index, answer, onAnswer }: { q: Question; index: number; answer: string; onAnswer: (a: string) => void }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5">
      <div className="flex items-start justify-between gap-4 mb-3">
        <span className="text-sm font-medium text-gray-900">
          <span className="font-bold text-indigo-600 mr-1">Q{index}.</span> {q.question}
        </span>
        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-semibold flex-shrink-0">{q.marks}M</span>
      </div>

      {q.type === "mcq" && q.options ? (
        <div className="grid grid-cols-2 gap-2">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => onAnswer(opt)}
              className={`text-left text-xs px-3 py-2.5 rounded-lg border transition-all ${
                answer === opt ? "bg-indigo-50 border-indigo-400 text-indigo-700 font-medium" : "border-gray-100 text-gray-600 hover:border-indigo-200 hover:bg-indigo-50"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <textarea
          rows={q.type === "long" ? 8 : 4}
          placeholder="Write your answer here…"
          value={answer}
          onChange={(e) => onAnswer(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
        />
      )}
    </div>
  );
}
