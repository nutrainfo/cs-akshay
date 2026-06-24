import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { subject, chapter, topic, mode } = await req.json();

  const prompts: Record<string, string> = {
    notes: `You are an expert CS Executive exam coach. Generate comprehensive study notes for CS Executive students on:
Subject: ${subject}
Chapter: ${chapter}
Topic: ${topic}

Provide a structured response in JSON format with these keys:
- summary: A concise 3-4 sentence overview
- keyPoints: Array of 8-12 key points (each as a string)
- importantSections: Array of 5-8 important legal provisions/sections/rules (each as "Section X: Description")
- examTips: Array of 5 exam-focused tips
- commonMistakes: Array of 4-5 common mistakes students make
- mnemonics: Array of 2-3 memory tricks/mnemonics

Focus on ICSI pattern, section numbers, penalties, compliance requirements. Return valid JSON only.`,

    flashcards: `You are an expert CS Executive exam coach. Create flashcards for CS Executive students on:
Subject: ${subject}
Chapter: ${chapter}
Topic: ${topic}

Generate 12 flashcards as JSON array. Each card has:
- front: Question or term (keep short)
- back: Answer or definition (concise but complete)

Cover definitions, sections, penalties, key provisions, case laws. Return valid JSON array only.`,

    questions: `You are an expert CS Executive exam coach. Generate exam questions for CS Executive students on:
Subject: ${subject}
Chapter: ${chapter}
Topic: ${topic}

Generate questions in JSON array format. Each question has:
- id: unique string
- type: "mcq" | "short" | "long"
- question: the question text
- options: array of 4 strings (for MCQ only)
- answer: complete model answer
- marks: number (1 for MCQ, 2-5 for short, 8-15 for long)
- hint: brief hint

Include: 5 MCQs (1 mark each), 4 short questions (2-5 marks), 2 long questions (8-15 marks).
Follow ICSI exam pattern. Return valid JSON array only.`,
  };

  const prompt = prompts[mode] || prompts.notes;

  const stream = await client.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 2000,
    messages: [{ role: "user", content: prompt }],
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (
          chunk.type === "content_block_delta" &&
          chunk.delta.type === "text_delta"
        ) {
          controller.enqueue(encoder.encode(chunk.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
