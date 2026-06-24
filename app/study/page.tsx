"use client";
import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { subjects, getSubjectById, colorMap, importanceLabel } from "@/lib/syllabus";
import type { StudyNotes, FlashCard, Question } from "@/lib/types";

type Mode = "notes" | "flashcards" | "questions";

function StudyContent() {
  const params = useSearchParams();
  const initSubject = params.get("subject") || subjects[0].id;

  const [selectedSubject, setSelectedSubject] = useState(initSubject);
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("notes");
  const [loading, setLoading] = useState(false);
  const [rawJson, setRawJson] = useState("");
  const [notes, setNotes] = useState<StudyNotes | null>(null);
  const [flashcards, setFlashcards] = useState<FlashCard[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showAnswer, setShowAnswer] = useState<Record<string, boolean>>({});

  const subject = getSubjectById(selectedSubject);
  const chapter = subject?.chapters.find((c) => c.id === selectedChapter);
  const topic = chapter?.topics.find((t) => t.id === selectedTopic);

  useEffect(() => {
    setSelectedChapter(null);
    setSelectedTopic(null);
    setNotes(null);
    setFlashcards([]);
    setQuestions([]);
  }, [selectedSubject]);

  useEffect(() => {
    setSelectedTopic(null);
    setNotes(null);
    setFlashcards([]);
    setQuestions([]);
  }, [selectedChapter]);

  const fetchContent = async (currentMode: Mode) => {
    if (!subject || !chapter || !topic) return;
    setLoading(true);
    setNotes(null);
    setFlashcards([]);
    setQuestions([]);
    setRawJson("");
    setCardIndex(0);
    setFlipped(false);
    setShowAnswer({});

    try {
      const res = await fetch("/api/study", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subject.name,
          chapter: chapter.name,
          topic: topic.name,
          mode: currentMode,
        }),
      });

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let text = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        text += decoder.decode(value, { stream: true });
        setRawJson(text);
      }

      const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      const parsed = JSON.parse(cleaned);

      if (currentMode === "notes") setNotes(parsed);
      else if (currentMode === "flashcards") setFlashcards(Array.isArray(parsed) ? parsed : []);
      else if (currentMode === "questions") setQuestions(Array.isArray(parsed) ? parsed : []);
    } catch {
      // ignore parse errors during streaming
    } finally {
      setLoading(false);
    }
  };

  const handleTopicSelect = (topicId: string) => {
    setSelectedTopic(topicId);
    setNotes(null);
    setFlashcards([]);
    setQuestions([]);
  };

  const handleMode = (m: Mode) => {
    setMode(m);
    if (selectedTopic && chapter && topic) {
      fetchContent(m);
    }
  };

  useEffect(() => {
    if (selectedTopic) fetchContent(mode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTopic]);

  const modeButtons: { key: Mode; label: string; icon: string }[] = [
    { key: "notes", label: "Study Notes", icon: "📖" },
    { key: "flashcards", label: "Flashcards", icon: "🃏" },
    { key: "questions", label: "Practice Q&A", icon: "❓" },
  ];

  return (
    <div className="max-w-7xl mx-auto flex gap-6">
      {/* Left panel – subject/chapter/topic selector */}
      <div className="w-64 flex-shrink-0 space-y-4">
        {/* Subject selector */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Subject</div>
          <div className="space-y-1">
            {subjects.map((s) => (
              <button
                key={s.id}
                onClick={() => setSelectedSubject(s.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                  selectedSubject === s.id
                    ? "bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span className="font-mono text-xs">{s.shortName}</span>
                <div className="text-xs text-gray-400 truncate">{s.name.split(" ").slice(0, 3).join(" ")}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Chapter selector */}
        {subject && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Chapter</div>
            <div className="space-y-1">
              {subject.chapters.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedChapter(c.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all ${
                    selectedChapter === c.id
                      ? "bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Topic selector */}
        {chapter && (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Topic</div>
            <div className="space-y-1">
              {chapter.topics.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleTopicSelect(t.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all ${
                    selectedTopic === t.id
                      ? "bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-yellow-500 text-xs leading-none mt-0.5 flex-shrink-0">
                      {"★".repeat(t.importance)}{"☆".repeat(5 - t.importance)}
                    </span>
                    <span>{t.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right panel – content */}
      <div className="flex-1 min-w-0 space-y-4">
        {!selectedTopic ? (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
            <div className="text-5xl mb-4">📚</div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Select a Topic</h2>
            <p className="text-gray-500">Choose a subject → chapter → topic from the left to start studying</p>
          </div>
        ) : (
          <>
            {/* Topic header */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-500 mb-1">{subject?.shortName} › {chapter?.name}</div>
                  <h2 className="text-xl font-bold text-gray-900">{topic?.name}</h2>
                  <div className="text-xs text-yellow-600 font-medium mt-1">
                    {importanceLabel[topic?.importance ?? 3]}
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${colorMap[subject?.color ?? "blue"]}`} />
              </div>

              {/* Mode tabs */}
              <div className="flex gap-2 mt-4">
                {modeButtons.map(({ key, label, icon }) => (
                  <button
                    key={key}
                    onClick={() => handleMode(key)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      mode === key
                        ? "bg-indigo-600 text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <span>{icon}</span> {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content area */}
            {loading ? (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
                <div className="inline-block w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-gray-500 text-sm">AI is generating content for <strong>{topic?.name}</strong>…</p>
              </div>
            ) : (
              <>
                {mode === "notes" && notes && <NotesView notes={notes} />}
                {mode === "flashcards" && flashcards.length > 0 && (
                  <FlashcardsView
                    cards={flashcards}
                    index={cardIndex}
                    flipped={flipped}
                    onFlip={() => setFlipped(!flipped)}
                    onPrev={() => { setCardIndex(Math.max(0, cardIndex - 1)); setFlipped(false); }}
                    onNext={() => { setCardIndex(Math.min(flashcards.length - 1, cardIndex + 1)); setFlipped(false); }}
                  />
                )}
                {mode === "questions" && questions.length > 0 && (
                  <QuestionsView questions={questions} showAnswer={showAnswer} toggleAnswer={(id) => setShowAnswer((p) => ({ ...p, [id]: !p[id] }))} />
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function NotesView({ notes }: { notes: StudyNotes }) {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><span>📋</span> Summary</h3>
        <p className="text-gray-700 leading-relaxed">{notes.summary}</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><span>🎯</span> Key Points</h3>
          <ul className="space-y-2">
            {notes.keyPoints?.map((p, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-700">
                <span className="text-indigo-500 font-bold flex-shrink-0">{i + 1}.</span> {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2"><span>⚖️</span> Important Sections</h3>
          <ul className="space-y-2">
            {notes.importantSections?.map((s, i) => (
              <li key={i} className="text-sm text-gray-700 bg-yellow-50 rounded-lg px-3 py-2 border border-yellow-100">{s}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-green-50 rounded-xl border border-green-100 p-5">
          <h3 className="font-bold text-green-800 mb-3 text-sm flex items-center gap-2"><span>✅</span> Exam Tips</h3>
          <ul className="space-y-1.5">
            {notes.examTips?.map((t, i) => (
              <li key={i} className="text-xs text-green-700 flex gap-1.5"><span>•</span>{t}</li>
            ))}
          </ul>
        </div>

        <div className="bg-red-50 rounded-xl border border-red-100 p-5">
          <h3 className="font-bold text-red-800 mb-3 text-sm flex items-center gap-2"><span>⚠️</span> Common Mistakes</h3>
          <ul className="space-y-1.5">
            {notes.commonMistakes?.map((m, i) => (
              <li key={i} className="text-xs text-red-700 flex gap-1.5"><span>•</span>{m}</li>
            ))}
          </ul>
        </div>

        <div className="bg-purple-50 rounded-xl border border-purple-100 p-5">
          <h3 className="font-bold text-purple-800 mb-3 text-sm flex items-center gap-2"><span>🧠</span> Mnemonics</h3>
          <ul className="space-y-2">
            {notes.mnemonics?.map((m, i) => (
              <li key={i} className="text-xs text-purple-700 bg-white rounded-lg p-2 border border-purple-100 italic">{m}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function FlashcardsView({ cards, index, flipped, onFlip, onPrev, onNext }: {
  cards: FlashCard[]; index: number; flipped: boolean;
  onFlip: () => void; onPrev: () => void; onNext: () => void;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 text-center space-y-6">
      <div className="text-sm text-gray-500">{index + 1} / {cards.length}</div>

      <div
        onClick={onFlip}
        className="min-h-48 rounded-2xl border-2 border-indigo-100 bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center p-8 cursor-pointer hover:border-indigo-300 transition-colors select-none"
      >
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-4">
            {flipped ? "Answer" : "Question"}
          </div>
          <p className="text-gray-900 font-medium text-lg leading-relaxed">
            {flipped ? cards[index].back : cards[index].front}
          </p>
          {!flipped && (
            <p className="text-xs text-indigo-400 mt-6">Click to reveal answer</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-center gap-4">
        <button onClick={onPrev} disabled={index === 0} className="px-6 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-medium text-sm disabled:opacity-40 hover:bg-gray-200 transition-colors">← Prev</button>
        <button onClick={onFlip} className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-medium text-sm hover:bg-indigo-700 transition-colors">Flip Card</button>
        <button onClick={onNext} disabled={index === cards.length - 1} className="px-6 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-medium text-sm disabled:opacity-40 hover:bg-gray-200 transition-colors">Next →</button>
      </div>

      <div className="flex justify-center gap-1.5 flex-wrap">
        {cards.map((_, i) => (
          <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === index ? "bg-indigo-600" : "bg-gray-200"}`} />
        ))}
      </div>
    </div>
  );
}

function QuestionsView({ questions, showAnswer, toggleAnswer }: {
  questions: Question[];
  showAnswer: Record<string, boolean>;
  toggleAnswer: (id: string) => void;
}) {
  const mcqs = questions.filter((q) => q.type === "mcq");
  const shorts = questions.filter((q) => q.type === "short");
  const longs = questions.filter((q) => q.type === "long");

  const Section = ({ title, qs }: { title: string; qs: Question[] }) => (
    <div>
      <h3 className="font-bold text-gray-700 mb-3 text-sm uppercase tracking-wide">{title}</h3>
      <div className="space-y-3">
        {qs.map((q, i) => (
          <div key={q.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <span className="text-xs font-semibold text-indigo-500 mr-2">Q{i + 1}.</span>
                <span className="text-sm font-medium text-gray-900">{q.question}</span>
              </div>
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-semibold flex-shrink-0">{q.marks}M</span>
            </div>
            {q.options && (
              <div className="grid grid-cols-2 gap-2 mb-3">
                {q.options.map((opt, j) => (
                  <div key={j} className="text-xs text-gray-600 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">{opt}</div>
                ))}
              </div>
            )}
            {q.hint && !showAnswer[q.id] && (
              <div className="text-xs text-blue-600 italic mb-2">💡 {q.hint}</div>
            )}
            <button
              onClick={() => toggleAnswer(q.id)}
              className="text-xs font-medium text-indigo-600 hover:text-indigo-800 underline"
            >
              {showAnswer[q.id] ? "Hide Answer" : "Show Answer"}
            </button>
            {showAnswer[q.id] && (
              <div className="mt-3 p-4 bg-green-50 rounded-xl border border-green-100 text-sm text-green-800 leading-relaxed">
                <div className="font-semibold mb-1">Model Answer:</div>
                {q.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {mcqs.length > 0 && <Section title="Multiple Choice Questions (1 Mark)" qs={mcqs} />}
      {shorts.length > 0 && <Section title="Short Answer Questions" qs={shorts} />}
      {longs.length > 0 && <Section title="Long Answer Questions" qs={longs} />}
    </div>
  );
}

export default function StudyPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" /></div>}>
      <StudyContent />
    </Suspense>
  );
}
