"use client";
import { useState } from "react";
import { subjects } from "@/lib/syllabus";

interface DaySession {
  time: string;
  duration: string;
  subject: string;
  topics: string[];
  activity: string;
  priority: string;
}

interface DayPlan {
  day: number;
  date: string;
  sessions: DaySession[];
  dailyGoal: string;
}

interface RevisionPlan {
  totalDays: number;
  dailyPlan: DayPlan[];
  weeklyMilestones: string[];
  lastWeekStrategy: string;
  examDayTips: string[];
}

export default function RevisionPage() {
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [examDate, setExamDate] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState(4);
  const [plan, setPlan] = useState<RevisionPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeDay, setActiveDay] = useState(0);

  const toggleSubject = (id: string) => {
    setSelectedSubjects((p) => p.includes(id) ? p.filter((s) => s !== id) : [...p, id]);
  };

  const generate = async () => {
    if (selectedSubjects.length === 0 || !examDate) return;
    setLoading(true);
    try {
      const subjectNames = selectedSubjects.map((id) => subjects.find((s) => s.id === id)?.shortName || id);
      const res = await fetch("/api/revision", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjects: subjectNames, examDate, hoursPerDay }),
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
      setPlan(parsed);
      setActiveDay(0);
    } catch {
      alert("Could not generate revision plan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const priorityColor: Record<string, string> = {
    high: "bg-red-100 text-red-700 border-red-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    low: "bg-green-100 text-green-700 border-green-200",
  };

  if (plan) {
    const day = plan.dailyPlan[activeDay];
    const visibleDays = plan.dailyPlan.slice(0, 30);

    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Your Revision Plan</h1>
            <p className="text-gray-500 text-sm">{plan.totalDays}-day plan · Exam: {examDate} · {hoursPerDay}h/day</p>
          </div>
          <button onClick={() => setPlan(null)} className="text-sm text-gray-500 hover:text-gray-700 underline">New Plan</button>
        </div>

        {/* Weekly milestones */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><span>🏆</span> Weekly Milestones</h3>
          <div className="grid grid-cols-2 gap-2">
            {plan.weeklyMilestones?.map((m, i) => (
              <div key={i} className="bg-indigo-50 rounded-xl px-4 py-3 text-sm text-indigo-800 border border-indigo-100">
                <span className="font-semibold">Week {i + 1}: </span>{m.replace(/^week \d+:?\s*/i, "")}
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          {/* Day selector */}
          <div className="w-48 flex-shrink-0 bg-white rounded-xl border border-gray-100 shadow-sm p-3 max-h-96 overflow-y-auto">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">Days</div>
            {visibleDays.map((d, i) => (
              <button
                key={i}
                onClick={() => setActiveDay(i)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all mb-0.5 ${
                  activeDay === i ? "bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <div className="font-medium">Day {d.day}</div>
                <div className="text-xs text-gray-400 truncate">{d.date}</div>
              </button>
            ))}
          </div>

          {/* Day detail */}
          {day && (
            <div className="flex-1 space-y-4">
              <div className="bg-indigo-50 rounded-xl border border-indigo-100 p-4">
                <div className="font-bold text-indigo-900">Day {day.day} – {day.date}</div>
                <div className="text-sm text-indigo-700 mt-1">🎯 Goal: {day.dailyGoal}</div>
              </div>

              {day.sessions?.map((session, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="font-semibold text-gray-900">{session.subject}</div>
                      <div className="text-xs text-gray-400 mt-0.5">{session.time} · {session.duration}</div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded border font-medium ${priorityColor[session.priority] || "bg-gray-100 text-gray-600 border-gray-200"}`}>
                        {session.priority}
                      </span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{session.activity}</span>
                    </div>
                  </div>
                  {session.topics?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {session.topics.map((t, j) => (
                        <span key={j} className="text-xs bg-indigo-50 text-indigo-700 border border-indigo-100 px-2.5 py-1 rounded-lg">{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-orange-50 rounded-xl border border-orange-100 p-5">
            <h3 className="font-bold text-orange-800 mb-2 flex items-center gap-2">⚡ Last Week Strategy</h3>
            <p className="text-sm text-orange-700">{plan.lastWeekStrategy}</p>
          </div>
          <div className="bg-green-50 rounded-xl border border-green-100 p-5">
            <h3 className="font-bold text-green-800 mb-3 flex items-center gap-2">✅ Exam Day Tips</h3>
            <ul className="space-y-1.5">
              {plan.examDayTips?.map((t, i) => (
                <li key={i} className="text-xs text-green-700 flex gap-1.5"><span>•</span>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Revision Planner</h1>
        <p className="text-gray-500 text-sm">AI creates a personalized day-by-day study schedule tailored to your exam</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-6">
        {/* Subject selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Select Subjects *</label>
          <div className="grid grid-cols-2 gap-2">
            {subjects.map((s) => (
              <button
                key={s.id}
                onClick={() => toggleSubject(s.id)}
                className={`text-left px-4 py-3 rounded-xl border-2 text-sm transition-all ${
                  selectedSubjects.includes(s.id)
                    ? "border-indigo-400 bg-indigo-50 text-indigo-700 font-medium"
                    : "border-gray-100 text-gray-600 hover:border-indigo-200"
                }`}
              >
                <div className="font-semibold">{s.shortName}</div>
                <div className="text-xs text-gray-400 mt-0.5">{s.name.split(" ").slice(0, 4).join(" ")}</div>
              </button>
            ))}
          </div>
          <button
            onClick={() => setSelectedSubjects(subjects.map((s) => s.id))}
            className="mt-2 text-xs text-indigo-600 hover:underline"
          >
            Select All
          </button>
        </div>

        {/* Exam date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Exam Date *</label>
          <input
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        {/* Hours per day */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Study Hours per Day: <span className="text-indigo-600">{hoursPerDay} hours</span>
          </label>
          <input
            type="range"
            min={2}
            max={10}
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>2 hrs (light)</span>
            <span>6 hrs (moderate)</span>
            <span>10 hrs (intensive)</span>
          </div>
        </div>

        <button
          onClick={generate}
          disabled={loading || selectedSubjects.length === 0 || !examDate}
          className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60"
        >
          {loading ? "Building Your Plan…" : "Generate Revision Plan"}
        </button>
      </div>
    </div>
  );
}
