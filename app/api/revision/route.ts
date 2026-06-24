import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { subjects, examDate, hoursPerDay } = await req.json();

  const prompt = `You are an expert CS Executive exam planner and study coach.

Create a personalized revision plan for a CS Executive student.
Selected Subjects: ${subjects.join(", ")}
Exam Date: ${examDate}
Available hours per day: ${hoursPerDay}

Generate a revision schedule as JSON:
{
  "totalDays": number,
  "dailyPlan": [
    {
      "day": number,
      "date": "day label",
      "sessions": [
        {
          "time": "morning/afternoon/evening",
          "duration": "X hours",
          "subject": "subject name",
          "topics": ["topic 1", "topic 2"],
          "activity": "Read notes / Practice questions / Mock test / Revision",
          "priority": "high/medium/low"
        }
      ],
      "dailyGoal": "What to achieve today"
    }
  ],
  "weeklyMilestones": ["week 1: ...", "week 2: ...", ...],
  "lastWeekStrategy": "What to do in the final week before exam",
  "examDayTips": ["tip 1", "tip 2", ...]
}

Create a realistic, achievable plan. Prioritize high-weightage topics.
Return valid JSON only.`;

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
