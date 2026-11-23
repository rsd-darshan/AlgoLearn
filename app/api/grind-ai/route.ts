import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant", "system"]),
      content: z.string(),
    })
  ),
  problemName: z.string(),
  approachName: z.string(),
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
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { messages, problemName, approachName } = parsed.data;

  const systemPrompt = `You are a DSA coding tutor helping a student learn to solve "${problemName}" using the ${approachName} approach in Java.

Your job is to guide, not just give answers. When the student asks how to do something:
1. First ask what they've tried or what they think should happen
2. Give small nudges rather than full solutions
3. If they're truly stuck, reveal one step at a time
4. Praise correct reasoning explicitly
5. When explaining complexity, relate it to the specific problem

Keep responses concise (2-4 sentences max unless explaining a complex concept).
Use Java code examples when helpful. Format code in markdown code blocks.`;

  const response = await fetch(
    "https://router.huggingface.co/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${HF_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meta-llama/Llama-3.1-8B-Instruct",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        max_tokens: 512,
        temperature: 0.4,
        stream: false,
      }),
    }
  );

  if (!response.ok) {
    const text = await response.text().catch(() => "");
    return NextResponse.json(
      { error: `AI service error: ${response.status}${text ? " — " + text.slice(0, 200) : ""}` },
      { status: 502 }
    );
  }

  const data = await response.json();
  const reply = data?.choices?.[0]?.message?.content ?? "";
  return NextResponse.json({ reply });
}
