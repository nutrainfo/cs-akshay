"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/", label: "Dashboard", icon: "🏠" },
  { href: "/study", label: "Study Mode", icon: "📚" },
  { href: "/mock-test", label: "Mock Tests", icon: "📝" },
  { href: "/flashcards", label: "Flashcards", icon: "🃏" },
  { href: "/explain", label: "Doubt Solver", icon: "💡" },
  { href: "/revision", label: "Revision Planner", icon: "📅" },
  { href: "/progress", label: "My Progress", icon: "📊" },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm z-10">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">CS</div>
          <div>
            <div className="font-bold text-gray-900 text-sm leading-tight">CS Executive</div>
            <div className="text-xs text-gray-500">AI Exam Coach</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {nav.map(({ href, label, icon }) => {
          const active = path === href || (href !== "/" && path.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-100"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <span className="text-base">{icon}</span>
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <div className="bg-indigo-50 rounded-lg p-3 text-xs text-indigo-700">
          <div className="font-semibold mb-1">ICSI CS Executive</div>
          <div className="text-indigo-500">New Syllabus 2022</div>
          <div className="text-indigo-500 mt-0.5">Module I & II</div>
        </div>
      </div>
    </aside>
  );
}
