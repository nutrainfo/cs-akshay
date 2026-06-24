"use client";
import { useState, useEffect } from "react";
import { subjects, importanceLabel } from "@/lib/syllabus";
import Link from "next/link";

type MasteryLevel = "not-started" | "beginner" | "learning" | "intermediate" | "strong" | "exam-ready";

const masteryConfig: Record<MasteryLevel, { label: string; color: string; bg: string; pct: number }> = {
  "not-started": { label: "Not Started", color: "text-gray-400", bg: "bg-gray-100", pct: 0 },
  beginner: { label: "Beginner", color: "text-red-600", bg: "bg-red-100", pct: 20 },
  learning: { label: "Learning", color: "text-orange-600", bg: "bg-orange-100", pct: 40 },
  intermediate: { label: "Intermediate", color: "text-yellow-600", bg: "bg-yellow-100", pct: 60 },
  strong: { label: "Strong", color: "text-blue-600", bg: "bg-blue-100", pct: 80 },
  "exam-ready": { label: "Exam Ready", color: "text-green-600", bg: "bg-green-100", pct: 100 },
};

const masteryOrder: MasteryLevel[] = ["not-started", "beginner", "learning", "intermediate", "strong", "exam-ready"];

export default function ProgressPage() {
  const [mastery, setMastery] = useState<Record<string, MasteryLevel>>({});

  useEffect(() => {
    const saved = localStorage.getItem("cs-mastery");
    if (saved) setMastery(JSON.parse(saved));
  }, []);

  const setTopicMastery = (topicId: string, level: MasteryLevel) => {
    const updated = { ...mastery, [topicId]: level };
    setMastery(updated);
    localStorage.setItem("cs-mastery", JSON.stringify(updated));
  };

  const allTopics = subjects.flatMap((s) => s.chapters.flatMap((c) => c.topics.map((t) => ({ ...t, subjectId: s.id, chapterName: c.name, subjectName: s.shortName }))));
  const totalTopics = allTopics.length;
  const studied = allTopics.filter((t) => mastery[t.id] && mastery[t.id] !== "not-started").length;
  const examReady = allTopics.filter((t) => mastery[t.id] === "exam-ready").length;
  const weakTopics = allTopics.filter((t) => (!mastery[t.id] || mastery[t.id] === "not-started" || mastery[t.id] === "beginner") && t.importance >= 4);

  const overallPct = Math.round(
    allTopics.reduce((a, t) => a + (masteryConfig[mastery[t.id] || "not-started"]?.pct || 0), 0) / (totalTopics * 100) * 100
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">My Progress</h1>
        <p className="text-gray-500 text-sm">Track your mastery level for every topic</p>
      </div>

      {/* Overview stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 text-center">
          <div className="text-3xl font-bold text-indigo-600">{overallPct}%</div>
          <div className="text-sm text-gray-500 mt-1">Overall Progress</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 text-center">
          <div className="text-3xl font-bold text-blue-600">{studied}</div>
          <div className="text-sm text-gray-500 mt-1">Topics Studied</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 text-center">
          <div className="text-3xl font-bold text-green-600">{examReady}</div>
          <div className="text-sm text-gray-500 mt-1">Exam Ready</div>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 text-center">
          <div className="text-3xl font-bold text-red-500">{weakTopics.length}</div>
          <div className="text-sm text-gray-500 mt-1">Weak Areas (High Priority)</div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <div className="flex justify-between text-sm font-medium text-gray-700 mb-3">
          <span>Overall Mastery</span>
          <span>{overallPct}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all" style={{ width: `${overallPct}%` }} />
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          {masteryOrder.slice(1).map((m) => (
            <span key={m}>{masteryConfig[m].label}</span>
          ))}
        </div>
      </div>

      {/* Weak areas */}
      {weakTopics.length > 0 && (
        <div className="bg-red-50 rounded-xl border border-red-100 p-5">
          <h3 className="font-bold text-red-800 mb-3 flex items-center gap-2">⚠️ Priority Topics Needing Attention</h3>
          <div className="grid grid-cols-2 gap-2">
            {weakTopics.slice(0, 10).map((t) => (
              <Link key={t.id} href={`/study?subject=${t.subjectId}`} className="bg-white rounded-lg p-3 border border-red-100 hover:border-red-300 transition-colors">
                <div className="text-xs font-semibold text-red-600">{t.subjectName}</div>
                <div className="text-sm text-gray-900 mt-0.5">{t.name}</div>
                <div className="text-xs text-yellow-500 mt-1">{"★".repeat(t.importance)}</div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Per-subject mastery */}
      {subjects.map((subject) => {
        const subjectTopics = subject.chapters.flatMap((c) => c.topics);
        const subjectPct = Math.round(
          subjectTopics.reduce((a, t) => a + (masteryConfig[mastery[t.id] || "not-started"]?.pct || 0), 0) / (subjectTopics.length * 100) * 100
        );

        return (
          <div key={subject.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-50">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded mr-2">{subject.shortName}</span>
                  <span className="font-semibold text-gray-900">{subject.name}</span>
                </div>
                <span className="text-sm font-bold text-indigo-600">{subjectPct}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1.5">
                <div className="bg-indigo-500 h-1.5 rounded-full transition-all" style={{ width: `${subjectPct}%` }} />
              </div>
            </div>

            <div className="divide-y divide-gray-50">
              {subject.chapters.map((chapter) => (
                <div key={chapter.id} className="p-4">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">{chapter.name}</div>
                  <div className="space-y-2">
                    {chapter.topics.map((topic) => {
                      const level = mastery[topic.id] || "not-started";
                      const config = masteryConfig[level];
                      return (
                        <div key={topic.id} className="flex items-center gap-3">
                          <div className="flex-1 text-sm text-gray-700">{topic.name}</div>
                          <div className="text-xs text-yellow-500">{"★".repeat(topic.importance)}</div>
                          <div className="flex gap-1">
                            {masteryOrder.map((m) => (
                              <button
                                key={m}
                                onClick={() => setTopicMastery(topic.id, m)}
                                title={masteryConfig[m].label}
                                className={`w-5 h-5 rounded-full border-2 transition-all ${level === m ? `${masteryConfig[m].bg} border-current ${masteryConfig[m].color}` : "border-gray-200 hover:border-gray-300"}`}
                              />
                            ))}
                          </div>
                          <span className={`text-xs font-medium ${config.color} min-w-20 text-right`}>{config.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
