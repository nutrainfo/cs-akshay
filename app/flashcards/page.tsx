"use client";
import { useState } from "react";
import { subjects } from "@/lib/syllabus";
import type { FlashCard } from "@/lib/types";

export default function FlashcardsPage() {
  const [selectedSubject, setSelectedSubject] = useState(subjects[0].id);
  const [selectedChapter, setSelectedChapter] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("");
  const [cards, setCards] = useState<FlashCard[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"idle" | "study">("idle");
  const [ratings, setRatings] = useState<Record<number, "easy" | "hard" | "medium">>({});

  const subject = subjects.find((s) => s.id === selectedSubject);
  const chapter = subject?.chapters.find((c) => c.id === selectedChapter);
  const topic = chapter?.topics.find((t) => t.id === selectedTopic);

  const generate = async () => {
    if (!subject) return;
    setLoading(true);
    try {
      const res = await fetch("/api/study", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subject.name,
          chapter: chapter?.name || "All Chapters",
          topic: topic?.name || "All Topics",
          mode: "flashcards",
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
      const parsed = JSON.parse(cleaned);
      setCards(Array.isArray(parsed) ? parsed : []);
      setIndex(0);
      setFlipped(false);
      setRatings({});
      setMode("study");
    } catch {
      alert("Failed to generate flashcards. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const rate = (r: "easy" | "medium" | "hard") => {
    setRatings((p) => ({ ...p, [index]: r }));
    if (index < cards.length - 1) {
      setIndex(index + 1);
      setFlipped(false);
    }
  };

  const easyCount = Object.values(ratings).filter((r) => r === "easy").length;
  const hardCount = Object.values(ratings).filter((r) => r === "hard").length;

  if (mode === "study" && cards.length > 0) {
    const done = index === cards.length - 1 && ratings[index];
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Flashcards</h1>
            <p className="text-sm text-gray-500">{subject?.shortName} – {topic?.name || chapter?.name || "All Topics"}</p>
          </div>
          <div className="flex gap-2 text-xs">
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg font-semibold">✓ {easyCount} Easy</span>
            <span className="bg-red-100 text-red-700 px-2 py-1 rounded-lg font-semibold">✗ {hardCount} Hard</span>
          </div>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>Card {index + 1} of {cards.length}</span>
            <span>{Math.round(((index + 1) / cards.length) * 100)}% complete</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div className="bg-indigo-600 h-2 rounded-full transition-all" style={{ width: `${((index + 1) / cards.length) * 100}%` }} />
          </div>
        </div>

        {done ? (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-10 text-center">
            <div className="text-4xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Deck Complete!</h2>
            <div className="grid grid-cols-3 gap-4 my-6">
              <div className="bg-green-50 rounded-xl p-4">
                <div className="text-2xl font-bold text-green-700">{easyCount}</div>
                <div className="text-xs text-green-600">Easy</div>
              </div>
              <div className="bg-yellow-50 rounded-xl p-4">
                <div className="text-2xl font-bold text-yellow-700">{Object.values(ratings).filter((r) => r === "medium").length}</div>
                <div className="text-xs text-yellow-600">Medium</div>
              </div>
              <div className="bg-red-50 rounded-xl p-4">
                <div className="text-2xl font-bold text-red-700">{hardCount}</div>
                <div className="text-xs text-red-600">Hard</div>
              </div>
            </div>
            <div className="flex gap-3 justify-center">
              <button onClick={() => { setIndex(0); setFlipped(false); setRatings({}); }} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-indigo-700 transition-colors">Study Again</button>
              <button onClick={() => setMode("idle")} className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors">New Deck</button>
            </div>
          </div>
        ) : (
          <>
            <div
              onClick={() => setFlipped(!flipped)}
              className="bg-white rounded-2xl border-2 border-indigo-100 shadow-sm min-h-64 flex items-center justify-center p-10 cursor-pointer hover:border-indigo-300 transition-all select-none group"
            >
              <div className="text-center">
                <div className={`inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-5 ${flipped ? "bg-green-100 text-green-700" : "bg-indigo-100 text-indigo-700"}`}>
                  {flipped ? "Answer" : "Question"}
                </div>
                <p className="text-gray-900 font-medium text-xl leading-relaxed">
                  {flipped ? cards[index].back : cards[index].front}
                </p>
                {!flipped && <p className="text-xs text-gray-400 mt-6 group-hover:text-indigo-400 transition-colors">Click to reveal answer</p>}
              </div>
            </div>

            {flipped ? (
              <div className="grid grid-cols-3 gap-3">
                <button onClick={() => rate("hard")} className="py-3 rounded-xl bg-red-50 border-2 border-red-200 text-red-700 font-semibold text-sm hover:bg-red-100 transition-colors">😰 Hard</button>
                <button onClick={() => rate("medium")} className="py-3 rounded-xl bg-yellow-50 border-2 border-yellow-200 text-yellow-700 font-semibold text-sm hover:bg-yellow-100 transition-colors">🤔 Medium</button>
                <button onClick={() => rate("easy")} className="py-3 rounded-xl bg-green-50 border-2 border-green-200 text-green-700 font-semibold text-sm hover:bg-green-100 transition-colors">✅ Easy</button>
              </div>
            ) : (
              <div className="text-center">
                <button onClick={() => setFlipped(true)} className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors">Flip Card</button>
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Flashcard Deck Generator</h1>
        <p className="text-gray-500 text-sm">AI generates smart flashcards for active recall practice</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
          <select
            value={selectedSubject}
            onChange={(e) => { setSelectedSubject(e.target.value); setSelectedChapter(""); setSelectedTopic(""); }}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            {subjects.map((s) => <option key={s.id} value={s.id}>{s.shortName} – {s.name}</option>)}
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
            {subject?.chapters.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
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
              {chapter?.topics.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
        )}

        <button
          onClick={generate}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60"
        >
          {loading ? "Generating Cards…" : "Generate Flashcards"}
        </button>
      </div>
    </div>
  );
}
