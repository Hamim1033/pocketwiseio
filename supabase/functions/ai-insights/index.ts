import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.24.2";

const RequestSchema = z.object({
  transactions: z.array(z.object({
    type: z.enum(["income", "expense"]),
    amount: z.number().positive(),
    category: z.string().min(1).max(100),
    description: z.string().max(200).optional().default(""),
    date: z.string().min(4).max(30),
  })).max(100),
  dateRangeLabel: z.string().max(80).optional(),
  budgets: z.array(z.object({ category: z.string(), limit: z.number(), spent: z.number() })).max(30).optional(),
  loans: z.array(z.object({ direction: z.string(), person: z.string(), remaining: z.number(), dueDate: z.string() })).max(30).optional(),
  goals: z.array(z.object({ name: z.string(), savedAmount: z.number(), targetAmount: z.number(), deadline: z.string() })).max(30).optional(),
});

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const raw = await req.json();
    const parsed = RequestSchema.safeParse(raw);
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: "Invalid request payload", details: parsed.error.flatten().fieldErrors }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const { transactions, dateRangeLabel, budgets, loans, goals } = parsed.data;
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const summary = transactions
      .map((t) => `${t.type}: ${t.amount} - ${t.category} (${t.description}) on ${t.date}`)
      .join("\n");
    const contextParts = [
      dateRangeLabel ? `Selected period: ${dateRangeLabel}` : "",
      summary ? `Transactions:\n${summary}` : "Transactions: none",
      budgets?.length ? `Budgets:\n${budgets.map(b => `${b.category}: spent ${b.spent} of ${b.limit}`).join("\n")}` : "",
      loans?.length ? `Active Loans:\n${loans.map(l => `${l.direction} (${l.person}): ${l.remaining} remaining, due ${l.dueDate}`).join("\n")}` : "",
      goals?.length ? `Goals:\n${goals.map(g => `${g.name}: ${g.savedAmount}/${g.targetAmount}, deadline ${g.deadline}`).join("\n")}` : "",
    ].filter(Boolean).join("\n\n");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: `You are a smart personal finance AI assistant. Analyze the user's recent transactions and provide exactly 3 financial insights. Each insight must be a JSON object with:
- "type": one of "alert", "tip", or "prediction"  
- "title": a short catchy title (3-5 words)
- "text": a concise actionable insight (1-2 sentences, max 120 chars)

Use ONLY the actual numbers provided by the user. Never fabricate transactions, balances, or history. Return ONLY a JSON array of 3 objects. No markdown, no explanation.`,
          },
          {
            role: "user",
            content: `Here is my financial snapshot:\n${contextParts}`,
          },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "provide_insights",
              description: "Return financial insights based on transaction analysis",
              parameters: {
                type: "object",
                properties: {
                  insights: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        type: { type: "string", enum: ["alert", "tip", "prediction"] },
                        title: { type: "string" },
                        text: { type: "string" },
                      },
                      required: ["type", "title", "text"],
                      additionalProperties: false,
                    },
                  },
                },
                required: ["insights"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "provide_insights" } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Add funds in Settings." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    let insights;

    if (toolCall?.function?.arguments) {
      const parsed = JSON.parse(toolCall.function.arguments);
      insights = parsed.insights;
    } else {
      // Fallback: try parsing content directly
      const content = data.choices?.[0]?.message?.content || "[]";
      insights = JSON.parse(content);
    }

    return new Response(JSON.stringify({ insights }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("AI insights error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
