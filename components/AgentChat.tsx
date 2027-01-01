"use client";

import { useEffect, useRef, useState } from "react";
import { industries, scripted, type Industry, type Msg, type AgentReply, type Card } from "@/lib/agent";
import { track } from "./client";

type Variant = "hero" | "widget" | "whatsapp";
type Line = Msg & { card?: Card; steps?: string[] };
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const tabList = Object.keys(industries) as Industry[];

export function Orb({ size = 36 }: { size?: number }) {
  return <span className="orb shrink-0" style={{ width: size, height: size }} aria-hidden="true" />;
}

function Steps({ steps, done }: { steps: string[]; done: number }) {
  return (
    <ul className="space-y-1 font-mono text-[11px] text-faint" aria-label="Agent actions">
      {steps.map((s, i) => (
        <li key={s} className={`flex items-center gap-2 ${i > done ? "opacity-0" : ""} transition-opacity`}>
          {i < done ? <span className="text-accent-text">✓</span> : <span className="spin" aria-hidden="true" />}
          {s}
        </li>
      ))}
    </ul>
  );
}

function CardView({ card, onPick, v }: { card: Card; onPick: (s: string) => void; v: Variant }) {
  const box = v === "whatsapp" ? "rounded-xl bg-white/10 p-3" : v === "widget" ? "rounded-2xl border border-slate-200 bg-white p-3.5" : "rounded-2xl border border-line bg-bg p-3.5";
  if (card.type === "slots")
    return (
      <div className={`${box} mt-2`}>
        <p className="font-mono text-[10px] uppercase tracking-wider opacity-60">Open slots</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {card.slots.map((s) => (
            <button key={s} onClick={() => onPick(s)} className="rounded-lg border border-current/20 px-2 py-2 text-[12.5px] font-medium hover:bg-accent hover:text-accent-ink hover:border-accent transition-colors">
              📅 {s}
            </button>
          ))}
        </div>
      </div>
    );
  if (card.type === "booked")
    return (
      <div className={`${box} mt-2`}>
        <p className="text-[13px] font-semibold">✅ Booked: {card.slot}</p>
        <p className="text-[12px] opacity-70">{card.business}</p>
        <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
          {["📅 Added to calendar", "💬 SMS sent", "🗂️ Saved to CRM"].map((t) => <span key={t} className="rounded-full bg-accent/15 px-2 py-0.5">{t}</span>)}
        </div>
      </div>
    );
  if (card.type === "quote")
    return (
      <div className={`${box} mt-2`}>
        <p className="font-mono text-[10px] uppercase tracking-wider opacity-60">Instant estimate</p>
        <p className="mt-1 text-[13px] font-semibold">{card.title}</p>
        <p className={`text-2xl font-semibold tracking-tight ${v === "whatsapp" ? "text-accent" : "text-accent-text"}`}>{card.range}</p>
        <p className="text-[12px] opacity-70">{card.note}</p>
      </div>
    );
  return (
    <div className={`${box} mt-2`}>
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-wider opacity-60">Lead qualified</p>
        <p className={`text-[13px] font-semibold ${v === "whatsapp" ? "text-accent" : "text-accent-text"}`}>Score {card.score}/100</p>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-current/10"><div className="h-full rounded-full bg-accent" style={{ width: `${card.score}%` }} /></div>
      <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[12px]">
        {card.fields.map(([k, v]) => <div key={k}><dt className="opacity-60">{k}</dt><dd className="font-medium truncate">{v}</dd></div>)}
      </dl>
    </div>
  );
}

export default function AgentChat({
  industry = "clinic", variant = "hero", height = 330, tabs = false, onReply, className = "", autoplay,
}: {
  industry?: Industry; variant?: Variant; height?: number; tabs?: boolean; onReply?: (r: AgentReply, all: Msg[]) => void; className?: string; autoplay?: string;
}) {
  const [ind, setInd] = useState<Industry>(industry);
  const cfg = industries[ind];
  const [lines, setLines] = useState<Line[]>([{ role: "assistant", content: cfg.greeting }]);
  const [chips, setChips] = useState<string[]>(cfg.chips);
  const [busy, setBusy] = useState(false);
  const [steps, setSteps] = useState<{ list: string[]; done: number } | null>(null);
  const [ms, setMs] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [yourTurn, setYourTurn] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const started = useRef(false);
  const wa = variant === "whatsapp";

  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [lines, steps, busy]);

  useEffect(() => {
    if (!autoplay || !root.current) return;
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || played.current) return;
      played.current = true;
      io.disconnect();
      await sleep(900);
      for (let i = 1; i <= autoplay.length; i++) { setText(autoplay.slice(0, i)); await sleep(45); }
      await sleep(350);
      await send(autoplay, true);
      setYourTurn(true);
    }, { threshold: 0.5 });
    io.observe(root.current);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay]);

  function switchTo(i: Industry) {
    if (busy) return;
    setInd(i);
    setLines([{ role: "assistant", content: industries[i].greeting }]);
    setChips(industries[i].chips);
    setMs(null);
  }

  async function send(content: string, auto = false) {
    content = content.trim();
    if (!content || busy) return;
    if (!auto) setYourTurn(false);
    if (!started.current && !auto) { started.current = true; track("demo_chat_started", { industry: ind }); }
    const history: Msg[] = [...lines.map(({ role, content }) => ({ role, content })), { role: "user", content }];
    setLines((l) => [...l, { role: "user", content }]);
    setText(""); setChips([]); setBusy(true);
    const t0 = performance.now();
    let r: AgentReply;
    try {
      const res = await fetch("/api/agent", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ industry: ind, messages: history }) });
      r = res.ok ? await res.json() : scripted(ind, history);
    } catch { r = scripted(ind, history); }
    if (r.steps?.length) {
      for (let i = 0; i <= r.steps.length; i++) { setSteps({ list: r.steps, done: i }); await sleep(i === 0 ? 250 : 520); }
    } else await sleep(350);
    setMs(performance.now() - t0);
    setSteps(null);
    const words = r.reply.split(" ");
    setLines((l) => [...l, { role: "assistant", content: "", steps: r.steps }]);
    for (let i = 1; i <= words.length; i++) {
      await sleep(28);
      setLines((l) => { const c = [...l]; c[c.length - 1] = { ...c[c.length - 1], content: words.slice(0, i).join(" ") }; return c; });
    }
    setLines((l) => { const c = [...l]; c[c.length - 1] = { ...c[c.length - 1], card: r.card }; return c; });
    setChips(r.chips ?? []);
    setBusy(false);
    if (r.booked) track("demo_booked", { industry: ind });
    onReply?.(r, [...history, { role: "assistant", content: r.reply }]);
  }

  const shell = wa ? "bg-[#0b141a] text-[#e9edef]" : variant === "widget" ? "bg-white text-[#0f172a]" : "";
  const bubbleBot = wa ? "bg-[#202c33] rounded-lg rounded-tl-none" : variant === "widget" ? "bg-slate-100 rounded-2xl rounded-tl-md" : "bg-fg/[.06] rounded-2xl rounded-tl-md";
  const bubbleUser = wa ? "bg-[#005c4b] rounded-lg rounded-tr-none" : variant === "widget" ? "bg-teal-600 text-white rounded-2xl rounded-tr-md" : "bg-accent text-accent-ink rounded-2xl rounded-tr-md";

  return (
    <div ref={root} className={`flex flex-col ${shell} ${className}`}>
      {tabs && (
        <div className="flex gap-1 border-b border-line p-1.5" role="tablist" aria-label="Pick a business">
          {tabList.map((t) => (
            <button key={t} role="tab" aria-selected={ind === t} onClick={() => switchTo(t)}
              className={`flex-1 rounded-xl px-2 py-2 text-[13px] transition-colors ${ind === t ? "bg-fg/[.08] text-fg font-medium" : "text-muted hover:text-fg"}`}>
              {industries[t].label}
            </button>
          ))}
        </div>
      )}
      {!wa && (
        <div className={`flex items-center gap-3 px-4 py-3 border-b ${variant === "widget" ? "border-slate-200" : "border-line"}`}>
          <Orb />
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-semibold leading-tight">{cfg.agent} <span className="font-normal opacity-60">· {cfg.role}</span></p>
            <p className="text-[12px] opacity-60 flex items-center gap-1.5">{cfg.business} · <span className="inline-block size-1.5 rounded-full bg-green-500" /> online 24/7</p>
          </div>
          <span className="rounded-full border border-current/15 px-2 py-0.5 font-mono text-[10px] opacity-70">{ms ? `replied in ${(ms / 1000).toFixed(1)}s` : "AI agent"}</span>
        </div>
      )}
      <div ref={box} className="flex-1 overflow-y-auto px-4 py-4 space-y-3" style={{ height }} aria-live="polite">
        {lines.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : ""}`}>
            {m.role === "assistant" && !wa && <Orb size={22} />}
            <div className={`max-w-[85%] px-3.5 py-2.5 text-[14px] leading-relaxed ${m.role === "user" ? bubbleUser : bubbleBot}`}>
              {m.content || <span className="opacity-50">…</span>}
              {m.card && <CardView card={m.card} onPick={(s) => send(s)} v={variant} />}
            </div>
          </div>
        ))}
        {steps && <div className="pl-8"><Steps steps={steps.list} done={steps.done} /></div>}
        {busy && !steps && lines.at(-1)?.role === "user" && (
          <div className="flex gap-2">{!wa && <Orb size={22} />}<div className={`${bubbleBot} px-3.5 py-3`}><span className="typing" aria-label="Typing"><i /><i /><i /></span></div></div>
        )}
      </div>
      {yourTurn && !busy && (
        <p className="mx-3 mb-1 rounded-lg bg-accent/15 px-3 py-1.5 text-center text-[12.5px] font-medium">👆 Your turn: tap an option or type anything</p>
      )}
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-3 pb-2">
          {chips.map((c) => (
            <button key={c} onClick={() => send(c)} disabled={busy}
              className={`rounded-full border px-3 py-1.5 text-[12.5px] transition-colors ${wa ? "border-[#00a884] text-[#00a884] hover:bg-[#00a884]/10" : variant === "widget" ? "border-teal-600/40 text-teal-700 hover:bg-teal-50" : "border-line-2 hover:border-fg"}`}>
              {c}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={(e) => { e.preventDefault(); send(text); }} className={`flex gap-2 p-3 border-t ${wa ? "border-white/10 bg-[#202c33]" : variant === "widget" ? "border-slate-200" : "border-line"}`}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type like a customer…" aria-label="Message the agent" maxLength={300}
          className={`flex-1 min-w-0 h-11 rounded-full px-4 text-[15px] outline-none ${wa ? "bg-[#2a3942] placeholder:text-white/40" : variant === "widget" ? "bg-slate-100 placeholder:text-slate-400" : "bg-bg-2 border border-line placeholder:text-faint"} ${yourTurn ? "ring-2 ring-accent" : ""}`} />
        <button disabled={busy || !text.trim()} aria-label="Send" className={`grid size-11 shrink-0 place-items-center rounded-full disabled:opacity-40 ${wa ? "bg-[#00a884] text-white" : variant === "widget" ? "bg-teal-600 text-white" : "bg-accent text-accent-ink"}`}>→</button>
      </form>
    </div>
  );
}
