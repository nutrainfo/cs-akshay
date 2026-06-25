import Link from "next/link";

const calculators = [
  {
    href: "/calculators/cagr",
    title: "CAGR Calculator",
    desc: "Compound Annual Growth Rate for any investment over time",
    icon: "📈",
    color: "blue",
  },
  {
    href: "/calculators/xirr",
    title: "XIRR Calculator",
    desc: "Extended IRR for SIP investments with irregular cash flows",
    icon: "📊",
    color: "indigo",
  },
  {
    href: "/calculators/lumpsum",
    title: "Lumpsum Calculator",
    desc: "Future value of a one-time lump sum investment",
    icon: "💰",
    color: "green",
  },
  {
    href: "/calculators/swp",
    title: "SWP Calculator",
    desc: "Systematic Withdrawal Plan — monthly withdrawals from a corpus",
    icon: "🏧",
    color: "orange",
  },
  {
    href: "/calculators/stp",
    title: "STP Calculator",
    desc: "Systematic Transfer Plan between two funds",
    icon: "🔄",
    color: "purple",
  },
  {
    href: "/calculators/retirement-corpus",
    title: "Retirement Corpus Calculator",
    desc: "Corpus needed to sustain your lifestyle through retirement",
    icon: "🏖️",
    color: "teal",
  },
  {
    href: "/calculators/fire",
    title: "FIRE Calculator",
    desc: "Financial Independence, Retire Early — your FIRE number & timeline",
    icon: "🔥",
    color: "red",
  },
  {
    href: "/calculators/coast-fire",
    title: "Coast FIRE Calculator",
    desc: "Minimum savings today to coast to financial independence",
    icon: "⛵",
    color: "cyan",
  },
  {
    href: "/calculators/financial-freedom",
    title: "Financial Freedom Calculator",
    desc: "Corpus required to live off passive income forever",
    icon: "🦅",
    color: "violet",
  },
  {
    href: "/calculators/inflation",
    title: "Inflation Calculator",
    desc: "Real purchasing power erosion over time",
    icon: "📉",
    color: "rose",
  },
  {
    href: "/calculators/goal-planning",
    title: "Goal Planning Calculator",
    desc: "SIP needed to reach any financial goal",
    icon: "🎯",
    color: "amber",
  },
  {
    href: "/calculators/child-education",
    title: "Child Education Calculator",
    desc: "Plan for your child's higher education expenses",
    icon: "🎓",
    color: "blue",
  },
  {
    href: "/calculators/marriage-planning",
    title: "Marriage Planning Calculator",
    desc: "Save for your child's or your own marriage expenses",
    icon: "💍",
    color: "pink",
  },
  {
    href: "/calculators/wealth-growth",
    title: "Wealth Growth Calculator",
    desc: "Year-by-year growth of SIP + lumpsum combined investments",
    icon: "🌱",
    color: "green",
  },
  {
    href: "/calculators/dividend-yield",
    title: "Dividend Yield Calculator",
    desc: "Annual dividend income and yield from stock holdings",
    icon: "💵",
    color: "emerald",
  },
  {
    href: "/calculators/stock-average",
    title: "Stock Average Calculator",
    desc: "Average cost of stocks bought at different prices",
    icon: "📋",
    color: "slate",
  },
  {
    href: "/calculators/portfolio-return",
    title: "Portfolio Return Calculator",
    desc: "Overall return and CAGR across all holdings",
    icon: "📂",
    color: "indigo",
  },
  {
    href: "/calculators/portfolio-allocation",
    title: "Portfolio Allocation Calculator",
    desc: "Rupee amounts per asset class based on allocation %",
    icon: "🥧",
    color: "orange",
  },
  {
    href: "/calculators/asset-allocation",
    title: "Asset Allocation Calculator",
    desc: "Recommended equity / debt / gold split for your risk profile",
    icon: "⚖️",
    color: "purple",
  },
  {
    href: "/calculators/mutual-fund-return",
    title: "Mutual Fund Return Calculator",
    desc: "Absolute return and CAGR from NAV-based investments",
    icon: "🏦",
    color: "teal",
  },
];

const colorStyles: Record<string, string> = {
  blue: "bg-blue-50 text-blue-700 border-blue-100 hover:border-blue-300",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-100 hover:border-indigo-300",
  green: "bg-green-50 text-green-700 border-green-100 hover:border-green-300",
  orange: "bg-orange-50 text-orange-700 border-orange-100 hover:border-orange-300",
  purple: "bg-purple-50 text-purple-700 border-purple-100 hover:border-purple-300",
  teal: "bg-teal-50 text-teal-700 border-teal-100 hover:border-teal-300",
  red: "bg-red-50 text-red-700 border-red-100 hover:border-red-300",
  cyan: "bg-cyan-50 text-cyan-700 border-cyan-100 hover:border-cyan-300",
  violet: "bg-violet-50 text-violet-700 border-violet-100 hover:border-violet-300",
  rose: "bg-rose-50 text-rose-700 border-rose-100 hover:border-rose-300",
  amber: "bg-amber-50 text-amber-700 border-amber-100 hover:border-amber-300",
  pink: "bg-pink-50 text-pink-700 border-pink-100 hover:border-pink-300",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100 hover:border-emerald-300",
  slate: "bg-slate-50 text-slate-700 border-slate-100 hover:border-slate-300",
};

export default function CalculatorsIndex() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Investment Calculators</h1>
        <p className="text-green-100 text-lg">
          20 calculators to plan, track and grow your wealth
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["FIRE", "CAGR", "SWP", "STP", "XIRR", "Retirement", "Goal Planning"].map((tag) => (
            <span key={tag} className="bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Calculators", value: 20, icon: "🧮" },
          { label: "Categories", value: 5, icon: "📂" },
          { label: "FIRE Tools", value: 3, icon: "🔥" },
          { label: "Goal Planners", value: 4, icon: "🎯" },
        ].map(({ label, value, icon }) => (
          <div key={label} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm text-center">
            <div className="text-2xl mb-2">{icon}</div>
            <div className="text-3xl font-bold text-gray-900">{value}</div>
            <div className="text-sm text-gray-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-4">
        {calculators.map(({ href, title, desc, icon, color }) => {
          const style = colorStyles[color] ?? colorStyles.blue;
          return (
            <Link
              key={href}
              href={href}
              className={`bg-white rounded-xl border shadow-sm p-5 flex flex-col gap-3 transition-all hover:shadow-md ${style}`}
            >
              <div className="text-2xl">{icon}</div>
              <div>
                <div className="font-semibold text-gray-900 text-sm leading-snug mb-1">{title}</div>
                <div className="text-xs text-gray-500 leading-relaxed">{desc}</div>
              </div>
              <div className="mt-auto text-xs font-medium">Open →</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
