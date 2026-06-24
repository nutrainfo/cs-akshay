import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { subject, chapter, topic, difficulty } = await req.json();

  const questionCounts = {
    easy: { mcq: 10, short: 3, long: 1 },
    medium: { mcq: 10, short: 4, long: 2 },
    hard: { mcq: 10, short: 5, long: 3 },
  };

  const counts = questionCounts[difficulty as keyof typeof questionCounts] || questionCounts.medium;

  const prompt = `You are an expert CS Executive exam paper setter following ICSI pattern. Create a ${difficulty} mock test for:
Subject: ${subject}
Chapter: ${chapter}
Topic: ${topic}

Generate a complete mock test as JSON with this structure:
{
  "title": "Mock Test title",
  "duration": minutes as number,
  "totalMarks": number,
  "questions": [array of questions]
}

Each question:
- id: "q1", "q2" etc
- type: "mcq" | "short" | "long"
- question: question text
- options: array of 4 strings (MCQ only, label as "A)", "B)", etc.)
- answer: complete model answer
- marks: 1 for MCQ, 3-5 for short, 8-15 for long
- hint: brief hint

Include exactly:
- ${counts.mcq} MCQ questions (1 mark each)
- ${counts.short} short questions (3-5 marks each)
- ${counts.long} long questions (8-15 marks each)

Follow ICSI CS Executive exam pattern strictly. Include section numbers, case laws where relevant.
Return valid JSON only, no markdown.`;

  const stream = await client.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 3000,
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
