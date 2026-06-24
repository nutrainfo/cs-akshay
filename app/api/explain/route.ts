import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { concept, subject, level } = await req.json();

  const levelPrompts = {
    beginner: "Explain as if to someone with zero prior knowledge. Use very simple language, analogies, and everyday examples.",
    intermediate: "Explain with moderate detail, including key provisions and their significance.",
    advanced: "Provide a deep, exam-oriented explanation with section numbers, exceptions, case laws, and comparison with related concepts.",
  };

  const prompt = `You are an expert CS Executive professor and exam coach.
Subject context: ${subject}
Concept to explain: ${concept}
Level: ${level}

${levelPrompts[level as keyof typeof levelPrompts] || levelPrompts.intermediate}

Structure your explanation as JSON:
{
  "concept": "${concept}",
  "level": "${level}",
  "explanation": "main explanation (2-4 paragraphs)",
  "keyPoints": ["point 1", "point 2", ...],
  "example": "A concrete real-world or exam example",
  "examAngle": "How this is typically tested in CS Executive exams",
  "relatedConcepts": ["related concept 1", "related concept 2", ...],
  "memoryTrick": "A mnemonic or memory trick"
}

Return valid JSON only.`;

  const stream = await client.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1500,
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
