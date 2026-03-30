import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { goals, equipment, experience, duration } = await req.json();

    if (!goals || !equipment) {
      return NextResponse.json({ error: "Goals and equipment are required." }, { status: 400 });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert certified personal trainer and periodization specialist. Provide detailed, structured, evidence-based training plans.";

    const userPrompt = `Create a detailed ${duration}-week periodized workout plan based on the following information:

- Fitness Goals: ${goals}
- Available Equipment: ${equipment}
- Training Experience: ${experience}
- Plan Duration: ${duration} weeks

Please structure your response with the following sections:

1. **Overview & Periodization Strategy** — Explain the mesocycle structure, phase goals, and progressive overload approach.
2. **Weekly Training Split** — Which muscle groups or movement patterns trained each day.
3. **Detailed Daily Workouts** — For each week block (e.g., Weeks 1-4, Weeks 5-8, etc.), provide:
   - Exercise name
   - Sets x Reps / Duration
   - Rest periods
   - Intensity cues (RPE, %1RM, or zone)
   - Progression note for the block
4. **Progressive Overload Schedule** — How volume and intensity increase week over week.
5. **Recovery & Deload Weeks** — When recovery weeks are programmed and what they look like.
6. **Warm-Up & Cool-Down Protocols** — Dynamic warm-up and post-session mobility.
7. **Fatigue Management & Readiness** — How to self-monitor and adjust if needed.

Use professional formatting with clear headers. Be specific with numbers, ranges, and progressions.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("DeepSeek API error:", error?.message || error);
    return NextResponse.json(
      { error: "Failed to generate workout plan. Please try again." },
      { status: 500 }
    );
  }
}
