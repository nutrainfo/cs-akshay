export interface Topic {
  id: string;
  name: string;
  importance: 1 | 2 | 3 | 4 | 5;
}

export interface Chapter {
  id: string;
  name: string;
  topics: Topic[];
}

export interface Subject {
  id: string;
  name: string;
  shortName: string;
  module: 1 | 2;
  color: string;
  chapters: Chapter[];
}

export const subjects: Subject[] = [
  {
    id: "jigl",
    name: "Jurisprudence, Interpretation & General Laws",
    shortName: "JIGL",
    module: 1,
    color: "blue",
    chapters: [
      {
        id: "jigl-1",
        name: "Introduction to Law",
        topics: [
          { id: "jigl-1-1", name: "Nature and Sources of Law", importance: 4 },
          { id: "jigl-1-2", name: "Schools of Jurisprudence", importance: 3 },
          { id: "jigl-1-3", name: "Rights and Duties", importance: 4 },
          { id: "jigl-1-4", name: "Legal Persons and Property", importance: 3 },
        ],
      },
      {
        id: "jigl-2",
        name: "Interpretation of Statutes",
        topics: [
          { id: "jigl-2-1", name: "Rules of Interpretation", importance: 5 },
          { id: "jigl-2-2", name: "Aids to Interpretation", importance: 4 },
          { id: "jigl-2-3", name: "Maxims of Interpretation", importance: 4 },
        ],
      },
      {
        id: "jigl-3",
        name: "General Laws",
        topics: [
          { id: "jigl-3-1", name: "Indian Contract Act, 1872", importance: 5 },
          { id: "jigl-3-2", name: "Transfer of Property Act, 1882", importance: 4 },
          { id: "jigl-3-3", name: "Sale of Goods Act, 1930", importance: 4 },
          { id: "jigl-3-4", name: "Negotiable Instruments Act, 1881", importance: 5 },
          { id: "jigl-3-5", name: "Limitation Act, 2016", importance: 3 },
        ],
      },
      {
        id: "jigl-4",
        name: "Administrative Law",
        topics: [
          { id: "jigl-4-1", name: "Principles of Natural Justice", importance: 5 },
          { id: "jigl-4-2", name: "Delegated Legislation", importance: 4 },
          { id: "jigl-4-3", name: "Judicial Review", importance: 4 },
        ],
      },
    ],
  },
  {
    id: "cl",
    name: "Company Law",
    shortName: "CL",
    module: 1,
    color: "purple",
    chapters: [
      {
        id: "cl-1",
        name: "Introduction to Company Law",
        topics: [
          { id: "cl-1-1", name: "Types of Companies", importance: 5 },
          { id: "cl-1-2", name: "Incorporation of Company", importance: 5 },
          { id: "cl-1-3", name: "Memorandum of Association", importance: 5 },
          { id: "cl-1-4", name: "Articles of Association", importance: 5 },
        ],
      },
      {
        id: "cl-2",
        name: "Share Capital & Debentures",
        topics: [
          { id: "cl-2-1", name: "Share Capital", importance: 5 },
          { id: "cl-2-2", name: "Prospectus & Allotment", importance: 4 },
          { id: "cl-2-3", name: "Debentures", importance: 4 },
          { id: "cl-2-4", name: "Charges", importance: 4 },
        ],
      },
      {
        id: "cl-3",
        name: "Management & Administration",
        topics: [
          { id: "cl-3-1", name: "Directors – Appointment & Powers", importance: 5 },
          { id: "cl-3-2", name: "Board Meetings", importance: 5 },
          { id: "cl-3-3", name: "General Meetings", importance: 5 },
          { id: "cl-3-4", name: "Resolutions", importance: 5 },
          { id: "cl-3-5", name: "Key Managerial Personnel", importance: 4 },
        ],
      },
      {
        id: "cl-4",
        name: "Accounts & Audit",
        topics: [
          { id: "cl-4-1", name: "Maintenance of Books of Accounts", importance: 4 },
          { id: "cl-4-2", name: "Statutory Audit", importance: 5 },
          { id: "cl-4-3", name: "Annual Return", importance: 5 },
        ],
      },
      {
        id: "cl-5",
        name: "Compromise, Reconstruction & Winding Up",
        topics: [
          { id: "cl-5-1", name: "Mergers & Amalgamations", importance: 4 },
          { id: "cl-5-2", name: "Winding Up", importance: 5 },
          { id: "cl-5-3", name: "Insolvency & Bankruptcy Code", importance: 5 },
        ],
      },
    ],
  },
  {
    id: "sobe",
    name: "Setting up of Business Entities & Closure",
    shortName: "SOBE",
    module: 1,
    color: "green",
    chapters: [
      {
        id: "sobe-1",
        name: "Business Entities",
        topics: [
          { id: "sobe-1-1", name: "Sole Proprietorship", importance: 3 },
          { id: "sobe-1-2", name: "Partnership Firm", importance: 4 },
          { id: "sobe-1-3", name: "LLP", importance: 5 },
          { id: "sobe-1-4", name: "Company", importance: 5 },
          { id: "sobe-1-5", name: "Section 8 Company", importance: 4 },
        ],
      },
      {
        id: "sobe-2",
        name: "Startup Ecosystem",
        topics: [
          { id: "sobe-2-1", name: "Startup India", importance: 4 },
          { id: "sobe-2-2", name: "DPIIT Recognition", importance: 3 },
          { id: "sobe-2-3", name: "Tax Exemptions for Startups", importance: 4 },
        ],
      },
      {
        id: "sobe-3",
        name: "Foreign Business Setup",
        topics: [
          { id: "sobe-3-1", name: "FDI Policy", importance: 5 },
          { id: "sobe-3-2", name: "FEMA – Key Provisions", importance: 5 },
          { id: "sobe-3-3", name: "Liaison & Branch Office", importance: 3 },
        ],
      },
      {
        id: "sobe-4",
        name: "Closure & Strike Off",
        topics: [
          { id: "sobe-4-1", name: "Strike Off under Companies Act", importance: 5 },
          { id: "sobe-4-2", name: "Voluntary Liquidation", importance: 4 },
          { id: "sobe-4-3", name: "Dissolution of LLP/Partnership", importance: 3 },
        ],
      },
    ],
  },
  {
    id: "tax",
    name: "Tax Laws",
    shortName: "TAX",
    module: 1,
    color: "red",
    chapters: [
      {
        id: "tax-1",
        name: "Income Tax – Basic Concepts",
        topics: [
          { id: "tax-1-1", name: "Residential Status & Incidence", importance: 5 },
          { id: "tax-1-2", name: "Heads of Income", importance: 5 },
          { id: "tax-1-3", name: "Deductions under Chapter VI-A", importance: 5 },
          { id: "tax-1-4", name: "Assessment Procedure", importance: 4 },
        ],
      },
      {
        id: "tax-2",
        name: "Income Tax – Corporate",
        topics: [
          { id: "tax-2-1", name: "MAT / AMT", importance: 5 },
          { id: "tax-2-2", name: "TDS / TCS Provisions", importance: 5 },
          { id: "tax-2-3", name: "Transfer Pricing", importance: 4 },
          { id: "tax-2-4", name: "Tax Planning", importance: 4 },
        ],
      },
      {
        id: "tax-3",
        name: "GST",
        topics: [
          { id: "tax-3-1", name: "Supply under GST", importance: 5 },
          { id: "tax-3-2", name: "Registration & Composition Scheme", importance: 5 },
          { id: "tax-3-3", name: "Input Tax Credit", importance: 5 },
          { id: "tax-3-4", name: "Returns & Payment", importance: 5 },
          { id: "tax-3-5", name: "GST Audit & Assessment", importance: 4 },
        ],
      },
      {
        id: "tax-4",
        name: "Customs Duty",
        topics: [
          { id: "tax-4-1", name: "Basic Concepts of Customs", importance: 4 },
          { id: "tax-4-2", name: "Valuation under Customs", importance: 4 },
          { id: "tax-4-3", name: "Import/Export Procedures", importance: 3 },
        ],
      },
    ],
  },
  {
    id: "cma",
    name: "Corporate & Management Accounting",
    shortName: "CMA",
    module: 2,
    color: "orange",
    chapters: [
      {
        id: "cma-1",
        name: "Corporate Accounting",
        topics: [
          { id: "cma-1-1", name: "Company Final Accounts", importance: 5 },
          { id: "cma-1-2", name: "Consolidation of Accounts", importance: 5 },
          { id: "cma-1-3", name: "Valuation of Shares & Goodwill", importance: 5 },
          { id: "cma-1-4", name: "Accounting for Amalgamation", importance: 4 },
        ],
      },
      {
        id: "cma-2",
        name: "Management Accounting",
        topics: [
          { id: "cma-2-1", name: "Marginal Costing", importance: 5 },
          { id: "cma-2-2", name: "Standard Costing & Variance Analysis", importance: 5 },
          { id: "cma-2-3", name: "Budgeting & Budgetary Control", importance: 5 },
          { id: "cma-2-4", name: "Decision Making Techniques", importance: 4 },
        ],
      },
      {
        id: "cma-3",
        name: "Financial Reporting",
        topics: [
          { id: "cma-3-1", name: "Indian Accounting Standards (Ind AS)", importance: 5 },
          { id: "cma-3-2", name: "Cash Flow Statement", importance: 5 },
          { id: "cma-3-3", name: "Ratio Analysis", importance: 4 },
        ],
      },
    ],
  },
  {
    id: "slcm",
    name: "Securities Laws & Capital Markets",
    shortName: "SLCM",
    module: 2,
    color: "teal",
    chapters: [
      {
        id: "slcm-1",
        name: "SEBI & Capital Market Regulations",
        topics: [
          { id: "slcm-1-1", name: "SEBI – Powers & Functions", importance: 5 },
          { id: "slcm-1-2", name: "SEBI (LODR) Regulations 2015", importance: 5 },
          { id: "slcm-1-3", name: "Insider Trading Regulations", importance: 5 },
          { id: "slcm-1-4", name: "Takeover Code", importance: 5 },
        ],
      },
      {
        id: "slcm-2",
        name: "Issue of Securities",
        topics: [
          { id: "slcm-2-1", name: "SEBI (ICDR) Regulations", importance: 5 },
          { id: "slcm-2-2", name: "IPO Process", importance: 5 },
          { id: "slcm-2-3", name: "Rights Issue & Bonus Issue", importance: 4 },
          { id: "slcm-2-4", name: "Private Placement", importance: 4 },
        ],
      },
      {
        id: "slcm-3",
        name: "Depository & Market Intermediaries",
        topics: [
          { id: "slcm-3-1", name: "Depositories Act, 1996", importance: 4 },
          { id: "slcm-3-2", name: "Mutual Funds", importance: 4 },
          { id: "slcm-3-3", name: "Alternative Investment Funds", importance: 3 },
        ],
      },
    ],
  },
  {
    id: "ebcl",
    name: "Economic, Business & Commercial Laws",
    shortName: "EBCL",
    module: 2,
    color: "indigo",
    chapters: [
      {
        id: "ebcl-1",
        name: "Competition Law",
        topics: [
          { id: "ebcl-1-1", name: "Competition Act, 2002", importance: 5 },
          { id: "ebcl-1-2", name: "Anti-competitive Agreements", importance: 5 },
          { id: "ebcl-1-3", name: "Abuse of Dominant Position", importance: 5 },
          { id: "ebcl-1-4", name: "CCI – Powers & Functions", importance: 4 },
        ],
      },
      {
        id: "ebcl-2",
        name: "Intellectual Property Laws",
        topics: [
          { id: "ebcl-2-1", name: "Patents Act, 1970", importance: 4 },
          { id: "ebcl-2-2", name: "Trademarks Act, 1999", importance: 5 },
          { id: "ebcl-2-3", name: "Copyright Act, 1957", importance: 4 },
          { id: "ebcl-2-4", name: "Geographical Indications", importance: 3 },
        ],
      },
      {
        id: "ebcl-3",
        name: "Consumer Protection",
        topics: [
          { id: "ebcl-3-1", name: "Consumer Protection Act, 2019", importance: 5 },
          { id: "ebcl-3-2", name: "E-commerce & Consumer Rights", importance: 4 },
          { id: "ebcl-3-3", name: "Product Liability", importance: 4 },
        ],
      },
      {
        id: "ebcl-4",
        name: "Information Technology Laws",
        topics: [
          { id: "ebcl-4-1", name: "IT Act, 2000", importance: 5 },
          { id: "ebcl-4-2", name: "Data Protection (DPDP Act 2023)", importance: 5 },
          { id: "ebcl-4-3", name: "Cyber Crimes", importance: 4 },
        ],
      },
    ],
  },
  {
    id: "fsm",
    name: "Financial & Strategic Management",
    shortName: "FSM",
    module: 2,
    color: "pink",
    chapters: [
      {
        id: "fsm-1",
        name: "Financial Management",
        topics: [
          { id: "fsm-1-1", name: "Capital Structure & Leverage", importance: 5 },
          { id: "fsm-1-2", name: "Capital Budgeting", importance: 5 },
          { id: "fsm-1-3", name: "Working Capital Management", importance: 5 },
          { id: "fsm-1-4", name: "Dividend Policy", importance: 4 },
        ],
      },
      {
        id: "fsm-2",
        name: "Strategic Management",
        topics: [
          { id: "fsm-2-1", name: "Strategic Analysis (SWOT, PESTLE)", importance: 4 },
          { id: "fsm-2-2", name: "Corporate Level Strategies", importance: 4 },
          { id: "fsm-2-3", name: "Business Level Strategies", importance: 4 },
          { id: "fsm-2-4", name: "Corporate Governance", importance: 5 },
        ],
      },
      {
        id: "fsm-3",
        name: "Risk Management",
        topics: [
          { id: "fsm-3-1", name: "Types of Financial Risks", importance: 4 },
          { id: "fsm-3-2", name: "Derivatives & Hedging", importance: 4 },
          { id: "fsm-3-3", name: "Enterprise Risk Management", importance: 3 },
        ],
      },
    ],
  },
];

export function getSubjectById(id: string): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

export function getChapterById(subjectId: string, chapterId: string): Chapter | undefined {
  const subject = getSubjectById(subjectId);
  return subject?.chapters.find((c) => c.id === chapterId);
}

export function getTopicById(subjectId: string, topicId: string): Topic | undefined {
  const subject = getSubjectById(subjectId);
  for (const chapter of subject?.chapters ?? []) {
    const topic = chapter.topics.find((t) => t.id === topicId);
    if (topic) return topic;
  }
}

export const importanceLabel: Record<number, string> = {
  5: "★★★★★ Critical",
  4: "★★★★ High Priority",
  3: "★★★ Medium",
  2: "★★ Low Priority",
  1: "★ Rarely Asked",
};

export const colorMap: Record<string, string> = {
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  green: "bg-green-500",
  red: "bg-red-500",
  orange: "bg-orange-500",
  teal: "bg-teal-500",
  indigo: "bg-indigo-500",
  pink: "bg-pink-500",
};

export const lightColorMap: Record<string, string> = {
  blue: "bg-blue-50 border-blue-200 text-blue-700",
  purple: "bg-purple-50 border-purple-200 text-purple-700",
  green: "bg-green-50 border-green-200 text-green-700",
  red: "bg-red-50 border-red-200 text-red-700",
  orange: "bg-orange-50 border-orange-200 text-orange-700",
  teal: "bg-teal-50 border-teal-200 text-teal-700",
  indigo: "bg-indigo-50 border-indigo-200 text-indigo-700",
  pink: "bg-pink-50 border-pink-200 text-pink-700",
};
