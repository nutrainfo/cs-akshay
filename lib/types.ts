export type StudyMode = "notes" | "flashcards" | "questions" | "test" | "explain";

export interface FlashCard {
  front: string;
  back: string;
}

export interface Question {
  id: string;
  type: "mcq" | "short" | "long";
  question: string;
  options?: string[];
  answer: string;
  marks: number;
  hint?: string;
}

export interface MockTest {
  title: string;
  duration: number;
  totalMarks: number;
  questions: Question[];
}

export interface StudyNotes {
  summary: string;
  keyPoints: string[];
  importantSections: string[];
  examTips: string[];
  commonMistakes: string[];
  mnemonics: string[];
}

export interface PerformanceRecord {
  topicId: string;
  score: number;
  totalQuestions: number;
  timestamp: number;
  masteryLevel: "beginner" | "learning" | "intermediate" | "strong" | "exam-ready";
}
