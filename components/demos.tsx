"use client";

import { useEffect, useRef, useState } from "react";
import AgentChat, { Orb } from "./AgentChat";
import type { AgentReply } from "@/lib/agent";
import type { WorkKind } from "@/lib/site";

export function Browser({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="frame-browser">
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">{["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} className="size-2.5 rounded-full" style={{ background: c }} />)}</span>
        <span className="mx-auto rounded-md bg-fg/[.05] px-3 py-0.5 font-mono text-[11px] text-faint">🔒 {url}</span>
      </div>
      {children}
    </div>
  );
}

/* 1. Dental clinic site + booking widget */
export function ClinicDemo() {
  return (
    <Browser url="brightsmile-dental.demo">
      <div className="grid md:grid-cols-[1fr_360px] bg-gradient-to-br from-teal-50 to-white text-slate-900">
        <div className="p-6 md:p-10">
          <p className="text-[13px] font-semibold text-teal-700">🦷 Brightsmile Dental</p>
          <h3 className="mt-6 text-3xl md:text-4xl font-semibold tracking-tight leading-tight">Gentle dentistry,<br />booked in seconds.</h3>
          <p className="mt-4 text-slate-600 text-[15px] max-w-sm">Checkups, whitening and emergency care. Ask Aria anything, day or night.</p>
          <div className="mt-6 grid grid-cols-3 gap-2 max-w-sm text-center text-[12px]">
            {[["$120", "Checkup"], ["$350", "Whitening"], ["$95", "Emergency"]].map(([p, t]) => (
              <div key={t} className="rounded-xl bg-white shadow-sm border border-slate-200 p-3"><p className="text-lg font-semibold">{p}</p><p className="text-slate-500">{t}</p></div>
            ))}
          </div>
          <p className="mt-6 text-[12px] text-slate-500">⭐ Open Mon–Sat · 9am–8pm</p>
        </div>
        <div className="border-t md:border-t-0 md:border-l border-slate-200 shadow-xl">
          <AgentChat industry="clinic" variant="widget" height={300} autoplay="How much is whitening?" />
        </div>
      </div>
    </Browser>
  );
}

/* 2. Real estate WhatsApp qualifier + live CRM */
export function RealEstateDemo() {
  const [lead, setLead] = useState<{ score: number; fields: [string, string][] } | null>(null);
  const [log, setLog] = useState<string[]>(["Waiting for a new WhatsApp lead…"]);
  function onReply(r: AgentReply) {
    if (r.steps) setLog((l) => [...r.steps!.map((s) => `✓ ${s}`), ...l].slice(0, 7));
    else setLog((l) => ["✓ Replied on WhatsApp", ...l].slice(0, 7));
    if (r.card?.type === "lead") setLead({ score: r.card.score, fields: r.card.fields });
  }
  return (
    <div className="grid md:grid-cols-[340px_1fr] gap-6 items-start">
      <div className="frame-phone">
        <div className="flex items-center gap-3 bg-[#202c33] px-4 py-3 text-[#e9edef]">
          <Orb size={32} />
          <div><p className="text-[14px] font-semibold">Harbor & Key Realty</p><p className="text-[11px] opacity-60">AI agent · typically replies instantly</p></div>
        </div>
        <AgentChat industry="realestate" variant="whatsapp" height={360} autoplay="Looking to buy" onReply={onReply} />
      </div>
      <div className="card p-5 md:p-6">
        <div className="flex items-center justify-between">
          <p className="eyebrow">CRM · live</p>
          <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[11px] text-accent-text">{lead ? "New qualified lead" : "Listening"}</span>
        </div>
        <div className="mt-5 rounded-2xl border border-line p-4">
          <div className="flex items-center justify-between">
            <p className="font-semibold">WhatsApp lead</p>
            <p className="font-mono text-[13px]">{lead ? `${lead.score}/100` : "–"}</p>
          </div>
          <div className="mt-3 h-2 rounded-full bg-fg/10"><div className="h-full rounded-full bg-accent transition-all duration-700" style={{ width: `${lead?.score ?? 6}%` }} /></div>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-[14px]">
            {(lead?.fields ?? [["Intent", "…"], ["Budget", "…"], ["Area", "…"], ["Status", "New"]]).map(([k, v]) => (
              <div key={k}><dt className="text-faint text-[12px]">{k}</dt><dd className="font-medium truncate">{v}</dd></div>
            ))}
          </dl>
        </div>
        <p className="eyebrow mt-6">Agent activity</p>
        <ul className="mt-3 space-y-1.5 font-mono text-[12px] text-muted" aria-live="polite">{log.map((l, i) => <li key={i}>{l}</li>)}</ul>
      </div>
    </div>
  );
}

/* 3. AC repair instant quote */
const problems = [
  { t: "AC not cooling", i: "❄️", r: [150, 450] },
  { t: "Strange noise", i: "🔊", r: [90, 250] },
  { t: "Water leaking", i: "💧", r: [120, 300] },
  { t: "Annual service", i: "🧰", r: [129, 129] },
];
const sizes = [{ t: "1 unit", m: 1 }, { t: "2–3 units", m: 1.6 }, { t: "4+ units", m: 2.3 }];
export function QuoteDemo() {
  const [p, setP] = useState<number | null>(null);
  const [s, setS] = useState<number | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const step = p === null ? 0 : s === null ? 1 : 2;
  const r = p !== null && s !== null ? problems[p].r.map((x) => Math.round((x * sizes[s].m) / 5) * 5) : null;
  const btn = (on: boolean) => `rounded-2xl border p-4 text-left transition-colors ${on ? "border-sky-500 bg-sky-50" : "border-slate-200 bg-white hover:border-sky-400"}`;
  return (
    <Browser url="coolline-ac.demo">
      <div className="bg-gradient-to-b from-sky-50 to-white p-6 md:p-10 text-slate-900 min-h-[420px]">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-sky-700">❄️ Coolline AC Repair</p>
          <p className="font-mono text-[11px] text-slate-500">Step {step + 1} of 3</p>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-slate-200"><div className="h-full rounded-full bg-sky-500 transition-all" style={{ width: `${((step + 1) / 3) * 100}%` }} /></div>
        {step === 0 && (
          <>
            <h3 className="mt-8 text-2xl font-semibold tracking-tight">What&apos;s the problem?</h3>
            <div className="mt-5 grid grid-cols-2 gap-3">{problems.map((x, i) => <button key={x.t} onClick={() => setP(i)} className={btn(false)}><span className="text-2xl">{x.i}</span><p className="mt-2 font-medium">{x.t}</p></button>)}</div>
          </>
        )}
        {step === 1 && (
          <>
            <h3 className="mt-8 text-2xl font-semibold tracking-tight">How many AC units?</h3>
            <div className="mt-5 grid grid-cols-3 gap-3">{sizes.map((x, i) => <button key={x.t} onClick={() => setS(i)} className={btn(false)}><p className="font-medium">{x.t}</p></button>)}</div>
            <button onClick={() => setP(null)} className="mt-4 text-[13px] text-slate-500 underline">← Back</button>
          </>
        )}
        {step === 2 && r && (
          <div className="mt-8 grid md:grid-cols-2 gap-6 items-start">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">Your instant estimate</p>
              <p className="mt-2 text-5xl font-semibold tracking-tight text-sky-700">{r[0] === r[1] ? `$${r[0]}` : `$${r[0]}–$${r[1]}`}</p>
              <p className="mt-2 text-[14px] text-slate-600">{problems[p!].t} · {sizes[s!].t}. Exact price confirmed on site before any work. Diagnostic fee waived if we fix it.</p>
              <button onClick={() => { setP(null); setS(null); setSlot(null); }} className="mt-4 text-[13px] text-slate-500 underline">Start again</button>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              {slot ? (
                <div role="status"><p className="font-semibold">✅ Technician booked for {slot}</p><p className="mt-1 text-[13px] text-slate-600">Confirmation sent by SMS and WhatsApp.</p></div>
              ) : (
                <>
                  <p className="font-medium">Book a technician</p>
                  <div className="mt-3 grid gap-2">{["Today 3–5pm", "Tomorrow 8–10am", "Tomorrow 1–3pm"].map((x) => <button key={x} onClick={() => setSlot(x)} className="rounded-xl bg-sky-600 px-3 py-2.5 text-[14px] font-medium text-white hover:bg-sky-700">📅 {x}</button>)}</div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </Browser>
  );
}

/* 4. Voice receptionist */
const script: { who: "ai" | "caller"; t: string }[] = [
  { who: "ai", t: "Hi, thanks for calling Northside Physio, this is Ava. How can I help you today?" },
  { who: "caller", t: "Hi, I hurt my back lifting a box yesterday. Can I see someone this week?" },
  { who: "ai", t: "Oh no, sorry to hear that. I can get you in with Dr. Patel tomorrow at 10:30, or Thursday at 4. Which works better?" },
  { who: "caller", t: "Tomorrow at 10:30 is perfect." },
  { who: "ai", t: "Lovely, you're all set for tomorrow at 10:30. I'll text you the details now. Anything else I can help with?" },
  { who: "caller", t: "No, that's it. Thanks!" },
  { who: "ai", t: "You're welcome. Take it easy, and see you tomorrow!" },
];

function rankVoices(all: SpeechSynthesisVoice[]) {
  const en = all.filter((v) => v.lang.startsWith("en"));
  const score = (v: SpeechSynthesisVoice) =>
    (/natural|neural|online/i.test(v.name) ? 50 : 0) + (/google/i.test(v.name) ? 30 : 0) + (/premium|enhanced|samantha|daniel|karen|moira/i.test(v.name) ? 25 : 0) +
    (/en-(gb|us)/i.test(v.lang) ? 5 : 0) - (/desktop|zira|david|mark|espeak/i.test(v.name) ? 40 : 0);
  return [...en].sort((a, b) => score(b) - score(a));
}
function getVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((res) => {
    const v = speechSynthesis.getVoices();
    if (v.length) return res(v);
    speechSynthesis.onvoiceschanged = () => res(speechSynthesis.getVoices());
    setTimeout(() => res(speechSynthesis.getVoices()), 1200);
  });
}

export function VoiceDemo() {
  const [line, setLine] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(true);
  const [secs, setSecs] = useState(0);
  const stop = useRef(false);
  useEffect(() => () => { stop.current = true; if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel(); }, []);
  useEffect(() => { if (!playing) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [playing]);

  async function play() {
    stop.current = false; setPlaying(true); setSecs(0); setLine(-1);
    const canSpeak = sound && typeof speechSynthesis !== "undefined";
    const voices = canSpeak ? rankVoices(await getVoices()) : [];
    const female = voices.find((v) => /female|samantha|karen|moira|zira|aria|jenny|libby|sonia|google uk english female/i.test(v.name)) ?? voices[0];
    const male = voices.find((v) => v !== female && /male|daniel|guy|ryan|google uk english male|\bmale\b/i.test(v.name)) ?? voices[1] ?? voices[0];
    for (let i = 0; i < script.length && !stop.current; i++) {
      setLine(i);
      const s = script[i];
      if (canSpeak && voices.length) {
        await new Promise<void>((res) => {
          const u = new SpeechSynthesisUtterance(s.t);
          u.voice = (s.who === "ai" ? female : male) ?? null;
          u.rate = s.who === "ai" ? 1.02 : 1.06; u.pitch = s.who === "ai" ? 1.05 : 0.95;
          u.onend = () => res(); u.onerror = () => res();
          speechSynthesis.speak(u);
        });
        await new Promise((r) => setTimeout(r, 250));
      } else await new Promise((r) => setTimeout(r, 900 + s.t.length * 38));
    }
    setPlaying(false); if (!stop.current) setLine(script.length);
  }
  function hang() { stop.current = true; speechSynthesis?.cancel(); setPlaying(false); }
  const done = line >= script.length;
  const mmss = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;

  return (
    <div className="grid md:grid-cols-[320px_1fr] gap-6 items-start">
      <div className="frame-phone !bg-gradient-to-b from-[#1b2a22] to-[#0b0f0d] text-white p-6 pb-8 text-center min-h-[460px] flex flex-col">
        <p className="text-[12px] opacity-60 mt-4">{playing ? "Call in progress" : done ? "Call ended" : "Incoming call"}</p>
        <p className="mt-2 text-xl font-semibold">Northside Physio</p>
        <p className="text-[13px] opacity-60">Answered by Ava · AI receptionist</p>
        <div className="my-10 flex justify-center"><Orb size={96} /></div>
        <div className="flex justify-center"><span className={`wave ${playing ? "" : "off"}`} aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} />)}</span></div>
        <p className="mt-3 font-mono text-[13px] opacity-70">{mmss}</p>
        <div className="mt-auto flex justify-center gap-4 pt-6">
          {playing ? (
            <button onClick={hang} className="rounded-full bg-red-500 px-6 py-3 font-medium">End call</button>
          ) : (
            <button onClick={play} className="rounded-full bg-green-500 px-6 py-3 font-medium text-black">▶ {done ? "Play again" : "Play the call"}</button>
          )}
        </div>
        <button onClick={() => setSound((s) => !s)} className="mt-3 text-[12px] opacity-60 underline">{sound ? "🔊 Sound on" : "🔇 Sound off (captions only)"}</button>
      </div>
      <div className="card p-5 md:p-6">
        <p className="eyebrow">Live transcript</p>
        <ul className="mt-4 space-y-3 min-h-[240px]" aria-live="polite">
          {line < 0 && <li className="text-muted text-[15px]">Press play to hear how the AI answers a real-style call. Turn your sound on.</li>}
          {script.slice(0, Math.max(0, Math.min(line + 1, script.length))).map((s, i) => (
            <li key={i} className={`flex gap-3 text-[15px] ${i === line ? "" : "opacity-70"}`}>
              <span className={`font-mono text-[11px] pt-1 w-14 shrink-0 ${s.who === "ai" ? "text-accent-text" : "text-faint"}`}>{s.who === "ai" ? "AVA (AI)" : "CALLER"}</span>
              <span>{s.t}</span>
            </li>
          ))}
        </ul>
        {done && (
          <div className="mt-5 grid sm:grid-cols-2 gap-3 text-[14px]">
            <div className="rounded-2xl border border-line p-4"><p className="eyebrow">Call summary</p><p className="mt-2">Back pain, new patient. Booked with Dr. Patel, tomorrow 10:30.</p></div>
            <div className="rounded-2xl border border-line p-4"><p className="eyebrow">SMS sent</p><p className="mt-2">&ldquo;You&apos;re booked at Northside Physio, tomorrow 10:30am. Reply C to change.&rdquo;</p></div>
          </div>
        )}
        <p className="mt-5 font-mono text-[11px] text-faint">Voice uses your browser&apos;s built-in speech. Real builds use a studio-quality AI voice.</p>
      </div>
    </div>
  );
}

export function DemoFor({ kind }: { kind: WorkKind }) {
  if (kind === "chat") return <ClinicDemo />;
  if (kind === "qualify") return <RealEstateDemo />;
  if (kind === "quote") return <QuoteDemo />;
  return <VoiceDemo />;
}
