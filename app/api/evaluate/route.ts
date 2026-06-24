import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { question, userAnswer, modelAnswer, marks } = await req.json();

  const prompt = `You are a strict but fair CS Executive examiner (ICSI pattern).

Question: ${question}
Total Marks: ${marks}
Model Answer: ${modelAnswer}
Student's Answer: ${userAnswer}

Evaluate the student's answer and respond as JSON:
{
  "marksAwarded": number (out of ${marks}),
  "percentage": number (0-100),
  "grade": "Excellent" | "Good" | "Average" | "Below Average" | "Poor",
  "feedback": "Detailed feedback on what was right and wrong",
  "missingPoints": ["missing point 1", "missing point 2", ...],
  "goodPoints": ["good point 1", "good point 2", ...],
  "modelAnswer": "The ideal answer",
  "tips": "Exam writing tips for this type of question"
}

Be strict but constructive. Deduct marks for missing key sections/provisions.
Return valid JSON only.`;

  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1000,
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.content[0].type === "text" ? response.content[0].text : "";

  return new Response(JSON.stringify({ result: text }), {
    headers: { "Content-Type": "application/json" },
  });
}
