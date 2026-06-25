"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const mainNav = [
  { href: "/", label: "Dashboard", icon: "🏠" },
  { href: "/study", label: "Study Mode", icon: "📚" },
  { href: "/mock-test", label: "Mock Tests", icon: "📝" },
  { href: "/flashcards", label: "Flashcards", icon: "🃏" },
  { href: "/explain", label: "Doubt Solver", icon: "💡" },
  { href: "/revision", label: "Revision Planner", icon: "📅" },
  { href: "/progress", label: "My Progress", icon: "📊" },
];

const calculators = [
  { href: "/calculators/cagr", label: "CAGR Calculator" },
  { href: "/calculators/xirr", label: "XIRR Calculator" },
  { href: "/calculators/lumpsum", label: "Lumpsum Calculator" },
  { href: "/calculators/swp", label: "SWP Calculator" },
  { href: "/calculators/stp", label: "STP Calculator" },
  { href: "/calculators/retirement-corpus", label: "Retirement Corpus" },
  { href: "/calculators/fire", label: "FIRE Calculator" },
  { href: "/calculators/coast-fire", label: "Coast FIRE Calculator" },
  { href: "/calculators/financial-freedom", label: "Financial Freedom" },
  { href: "/calculators/inflation", label: "Inflation Calculator" },
  { href: "/calculators/goal-planning", label: "Goal Planning" },
  { href: "/calculators/child-education", label: "Child Education" },
  { href: "/calculators/marriage-planning", label: "Marriage Planning" },
  { href: "/calculators/wealth-growth", label: "Wealth Growth" },
  { href: "/calculators/dividend-yield", label: "Dividend Yield" },
  { href: "/calculators/stock-average", label: "Stock Average" },
  { href: "/calculators/portfolio-return", label: "Portfolio Return" },
  { href: "/calculators/portfolio-allocation", label: "Portfolio Allocation" },
  { href: "/calculators/asset-allocation", label: "Asset Allocation" },
  { href: "/calculators/mutual-fund-return", label: "Mutual Fund Return" },
];

export default function Sidebar() {
  const path = usePathname();
  const isCalcActive = path.startsWith("/calculators");
  const [calcOpen, setCalcOpen] = useState(isCalcActive);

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

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {mainNav.map(({ href, label, icon }) => {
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

        {/* Investment Calculators section */}
        <div className="pt-2">
          <div className="px-3 pb-1">
            <div className="h-px bg-gray-100" />
          </div>
          <button
            onClick={() => setCalcOpen((o) => !o)}
            className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              isCalcActive
                ? "bg-green-50 text-green-700 border border-green-100"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-base">🧮</span>
              <span>Calculators</span>
            </div>
            <span className="text-xs text-gray-400">{calcOpen ? "▲" : "▼"}</span>
          </button>

          {calcOpen && (
            <div className="mt-1 ml-3 pl-3 border-l border-gray-100 space-y-0.5">
              <Link
                href="/calculators"
                className={`block px-2 py-1.5 rounded text-xs font-semibold transition-all ${
                  path === "/calculators"
                    ? "text-green-700 bg-green-50"
                    : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                }`}
              >
                All Calculators
              </Link>
              {calculators.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`block px-2 py-1.5 rounded text-xs transition-all ${
                    path === href
                      ? "text-green-700 bg-green-50 font-medium"
                      : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          )}
        </div>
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
