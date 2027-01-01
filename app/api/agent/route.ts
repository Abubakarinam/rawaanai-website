import { NextResponse } from "next/server";
import { industries, scripted, SHARED_RULES, type Industry, type Msg } from "@/lib/agent";

const hits = new Map<string, { n: number; t: number }>();
const LIMIT = 30; // requests per IP per 10 minutes
const WINDOW = 10 * 60 * 1000;

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || now - h.t > WINDOW) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  h.n++;
  return h.n > LIMIT;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
  if (limited(ip)) return NextResponse.json({ reply: "You've reached the chat limit for now. Message us on WhatsApp and we'll show you more.", chips: [] }, { status: 429 });

  const body = await req.json().catch(() => null);
  const industry = (body?.industry in industries ? body.industry : "clinic") as Industry;
  const history: Msg[] = (Array.isArray(body?.messages) ? body.messages : [])
    .slice(-12)
    .filter((m: Msg) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, 500) }));

  const fallback = scripted(industry, history);
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key || !history.length) return NextResponse.json(fallback);

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({
        model: process.env.AGENT_MODEL ?? "claude-haiku-5-5",
        max_tokens: 160,
        system: `${industries[industry].system}\n${SHARED_RULES}`,
        messages: history[0].role === "assistant" ? history.slice(1) : history,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    const text: string = data?.content?.[0]?.text ?? "";
    const m = text.match(/BOOKED:\s*(.+)\s*$/);
    const reply = text.replace(/\n?BOOKED:.*$/, "").trim();
    if (!reply) throw new Error("empty");
    const slot = m?.[1]?.trim();
    return NextResponse.json(
      slot
        ? { reply, chips: ["What else can you do?"], steps: ["Checking the calendar", "Reserving the slot", "Sending SMS confirmation"], card: { type: "booked", slot, business: industries[industry].business }, booked: slot }
        : { reply, chips: fallback.chips, card: fallback.card?.type === "slots" ? fallback.card : undefined }
    );
  } catch {
    return NextResponse.json(fallback);
  }
}
