import Link from "next/link";
import { subjects, colorMap, importanceLabel } from "@/lib/syllabus";

export default function Dashboard() {
  const module1 = subjects.filter((s) => s.module === 1);
  const module2 = subjects.filter((s) => s.module === 2);

  const stats = [
    { label: "Subjects", value: subjects.length, icon: "📚" },
    {
      label: "Chapters",
      value: subjects.reduce((a, s) => a + s.chapters.length, 0),
      icon: "📖",
    },
    {
      label: "Topics",
      value: subjects.reduce(
        (a, s) => a + s.chapters.reduce((b, c) => b + c.topics.length, 0),
        0
      ),
      icon: "🎯",
    },
    { label: "Critical Topics", value: subjects.reduce((a, s) => a + s.chapters.reduce((b, c) => b + c.topics.filter((t) => t.importance === 5).length, 0), 0), icon: "⭐" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">CS Executive AI Exam Coach</h1>
        <p className="text-indigo-100 text-lg">
          ICSI New Syllabus 2022 · Module I & II · AI-Powered Preparation
        </p>
        <div className="flex gap-3 mt-6">
          <Link
            href="/study"
            className="bg-white text-indigo-700 font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-indigo-50 transition-colors"
          >
            Start Studying
          </Link>
          <Link
            href="/mock-test"
            className="bg-indigo-500 border border-indigo-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-indigo-400 transition-colors"
          >
            Take Mock Test
          </Link>
          <Link
            href="/revision"
            className="bg-purple-500 border border-purple-400 text-white font-semibold px-5 py-2.5 rounded-xl text-sm hover:bg-purple-400 transition-colors"
          >
            Revision Planner
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map(({ label, value, icon }) => (
          <div key={label} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm text-center">
            <div className="text-2xl mb-2">{icon}</div>
            <div className="text-3xl font-bold text-gray-900">{value}</div>
            <div className="text-sm text-gray-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { href: "/explain", icon: "💡", title: "Doubt Solver", desc: "Get instant explanations for any concept at beginner, intermediate or advanced level" },
          { href: "/flashcards", icon: "🃏", title: "Flashcards", desc: "Practice active recall with AI-generated flashcards for every topic" },
          { href: "/progress", icon: "📊", title: "Track Progress", desc: "Monitor your mastery level across all subjects and identify weak areas" },
        ].map(({ href, icon, title, desc }) => (
          <Link key={href} href={href} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all group">
            <div className="text-2xl mb-3">{icon}</div>
            <div className="font-semibold text-gray-900 group-hover:text-indigo-700 mb-1">{title}</div>
            <div className="text-sm text-gray-500">{desc}</div>
          </Link>
        ))}
      </div>

      {/* Module 1 */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-sm font-semibold">Module I</span>
          {module1.map((s) => s.shortName).join(" · ")}
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {module1.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </div>

      {/* Module 2 */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-sm font-semibold">Module II</span>
          {module2.map((s) => s.shortName).join(" · ")}
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {module2.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SubjectCard({ subject }: { subject: (typeof subjects)[0] }) {
  const criticalCount = subject.chapters.reduce(
    (a, c) => a + c.topics.filter((t) => t.importance === 5).length,
    0
  );
  const topicCount = subject.chapters.reduce((a, c) => a + c.topics.length, 0);

  return (
    <Link
      href={`/study?subject=${subject.id}`}
      className="bg-white rounded-xl border border-gray-100 shadow-sm hover:border-indigo-200 hover:shadow-md transition-all overflow-hidden group"
    >
      <div className={`${colorMap[subject.color]} h-1.5 w-full`} />
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span className={`text-xs font-bold px-2 py-0.5 rounded ${colorMap[subject.color]} text-white`}>
              {subject.shortName}
            </span>
            <h3 className="font-semibold text-gray-900 mt-2 text-sm leading-snug group-hover:text-indigo-700">
              {subject.name}
            </h3>
          </div>
        </div>
        <div className="flex gap-4 text-xs text-gray-500 mb-4">
          <span>{subject.chapters.length} chapters</span>
          <span>{topicCount} topics</span>
          <span className="text-orange-600 font-medium">{criticalCount} critical</span>
        </div>
        <div className="space-y-1.5">
          {subject.chapters.slice(0, 3).map((chapter) => (
            <div key={chapter.id} className="flex items-center gap-2 text-xs text-gray-600">
              <div className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0" />
              {chapter.name}
            </div>
          ))}
          {subject.chapters.length > 3 && (
            <div className="text-xs text-gray-400">+{subject.chapters.length - 3} more chapters</div>
          )}
        </div>
        <div className="mt-4 text-xs text-indigo-600 font-medium group-hover:underline">
          Study now →
        </div>
      </div>
    </Link>
  );
}
