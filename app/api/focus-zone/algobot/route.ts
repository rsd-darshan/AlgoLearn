import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getPhasePrompt, getNextPhase } from "@/lib/focus-zone/algobot/learning-state-machine";
import type { LearningPhase } from "@/lib/focus-zone/types";

const requestSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "algobot"]),
      content: z.string(),
    })
  ),
  phase: z.enum(["assess", "teach", "practice", "verify", "reflect"]),
  problemSlug: z.string().optional(),
  concept: z.string(),
  sessionId: z.string(),
  masteredConcepts: z.array(z.string()).optional(),
});

export async function POST(req: NextRequest) {
  const HF_TOKEN = process.env.HF_TOKEN;
  if (!HF_TOKEN) {
    return NextResponse.json(
      { error: "HF_TOKEN is not configured. Add it to your .env.local file." },
      { status: 503 }
    );
  }

  const json = await req.json().catch(() => null);
  const parsed = requestSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request body", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { messages, phase, problemSlug, concept, sessionId, masteredConcepts = [] } = parsed.data;

  const phasePrompt = getPhasePrompt(phase, concept, problemSlug);
  const systemPrompt = `You are AlgoBot, a highly structured AI learning mentor specializing in Data Structures and Algorithms in Java. Your goal is to guide users from zero knowledge to interview-level expertise through a structured mastery learning cycle.

Current Phase: ${phase.toUpperCase()}
Concept: ${concept}
Problem: ${problemSlug || "General DSA"}
Mastered Concepts: ${masteredConcepts.length > 0 ? masteredConcepts.join(", ") : "None yet"}

${phasePrompt}

IMPORTANT BEHAVIORS:
- Keep responses concise (2-4 sentences max, unless explaining a complex concept)
- Use Java code examples when helpful, formatted in markdown code blocks
- Adapt difficulty based on user responses
- Praise correct reasoning explicitly
- Guide with nudges, not full solutions
- When the user asks related questions, briefly answer but redirect to the current phase
- After each meaningful exchange, internally track if they're ready to progress

RESPONSE FORMAT:
Always end with one of these indicators (internal state only):
[CONCEPT_MASTERED] if the user demonstrates solid understanding
[NEEDS_MORE_PRACTICE] if they're struggling
[READY_TO_ADVANCE] if they're ready for the next phase
`;

  try {
    const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta-llama/Llama-3.1-8B-Instruct",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.map((m) => ({
            role: m.role === "algobot" ? "assistant" : "user",
            content: m.content,
          })),
        ],
        max_tokens: 512,
        temperature: 0.4,
        stream: false,
      }),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      return NextResponse.json(
        {
          error: `AI service error: ${response.status}${
            text ? " — " + text.slice(0, 200) : ""
          }`,
        },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content ?? "";

    // Detect internal state markers
    let newPhase = phase;
    let conceptMastered = false;
    let needsMorePractice = false;

    if (reply.includes("[CONCEPT_MASTERED]")) {
      conceptMastered = true;
      newPhase = "verify";
    } else if (reply.includes("[NEEDS_MORE_PRACTICE]")) {
      needsMorePractice = true;
    } else if (reply.includes("[READY_TO_ADVANCE]")) {
      // Logic to advance phase
      newPhase = getNextPhase({
        sessionId,
        currentPhase: phase,
        masteredConcepts,
        currentFocus: concept,
        messages: [],
        sessionStartTime: Date.now(),
        lastActivityTime: Date.now(),
        problemAttempts: new Map(),
      }) as LearningPhase;
    }

    // Clean up response (remove internal markers)
    const cleanedReply = reply
      .replace(/\[CONCEPT_MASTERED\]/g, "")
      .replace(/\[NEEDS_MORE_PRACTICE\]/g, "")
      .replace(/\[READY_TO_ADVANCE\]/g, "")
      .trim();

    return NextResponse.json({
      reply: cleanedReply,
      recommendedPhase: newPhase,
      conceptMastered,
      needsMorePractice,
      sessionUpdated: true,
    });
  } catch (error) {
    console.error("AlgoBot API error:", error);
    return NextResponse.json(
      { error: "Failed to get AI response. Please try again." },
      { status: 500 }
    );
  }
}
