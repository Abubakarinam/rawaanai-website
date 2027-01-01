"use client";

import { useRef, useState } from "react";
import { track } from "./client";

const speeds = [
  { label: "Under 5 minutes", lift: 0 },
  { label: "Within an hour", lift: 0 },
  { label: "A few hours", lift: 0.5 },
  { label: "Next day or later", lift: 1 },
];

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Slider({ id, label, v, set, min, max, step, fmt, touch }: { touch: () => void; id: string; label: string; v: number; set: (n: number) => void; min: number; max: number; step: number; fmt: (n: number) => string }) {
  return (
    <div>
      <div className="flex justify-between text-[14px]"><label htmlFor={id} className="text-muted">{label}</label><span className="font-mono tabular-nums">{fmt(v)}</span></div>
      <input id={id} type="range" min={min} max={max} step={step} value={v} onChange={(e) => { set(+e.target.value); touch(); }} className="mt-3 w-full" />
    </div>
  );
}

export default function Calculator() {
  const [leads, setLeads] = useState(120);
  const [value, setValue] = useState(400);
  const [close, setClose] = useState(20);
  const [speed, setSpeed] = useState(2);
  const used = useRef(false);
  const touch = () => { if (!used.current) { used.current = true; track("calculator_used"); } };

  const lift = speeds[speed].lift;
  const monthly = leads * (close / 100) * value * lift;

  return (
    <div className="grid md:grid-cols-[1.1fr_1fr] gap-4">
      <div className="card p-6 md:p-8 grid gap-7">
        <Slider id="leads" label="Enquiries per month" v={leads} set={setLeads} min={10} max={1000} step={10} fmt={String} touch={touch} />
        <Slider id="value" label="Average job / patient value" v={value} set={setValue} min={50} max={10000} step={50} fmt={money} touch={touch} />
        <Slider id="close" label="How many enquiries become customers" v={close} set={setClose} min={5} max={60} step={1} fmt={(n) => `${n}%`} touch={touch} />
        <fieldset>
          <legend className="text-[14px] text-muted">How fast do you usually reply?</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {speeds.map((s, i) => (
              <button key={s.label} type="button" aria-pressed={speed === i} onClick={() => { setSpeed(i); touch(); }}
                className={`rounded-xl border px-3 py-2.5 text-[14px] text-left transition-colors ${speed === i ? "border-accent/60 bg-accent/10 text-fg" : "border-line text-muted hover:border-line-2"}`}>
                {s.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="card p-6 md:p-8 flex flex-col justify-between gap-8 bg-gradient-to-b from-accent/[.07] to-transparent">
        <div>
          <p className="eyebrow">Estimated revenue at stake</p>
          <p className="mt-3 text-[clamp(2.75rem,6vw,4.5rem)] font-semibold tracking-[-0.04em] leading-none tabular-nums" aria-live="polite">
            {money(monthly)}<span className="text-[0.35em] text-muted font-normal tracking-normal"> /month</span>
          </p>
          <p className="mt-4 text-muted text-[15px]">
            {lift === 0
              ? "You already reply fast. An agent would mainly save your team's time and cover nights and weekends."
              : `That's about ${money(monthly * 12)} a year from leads that went cold before you replied.`}
          </p>
        </div>
        <details className="text-[13px] text-faint border-t border-line pt-4">
          <summary className="text-muted hover:text-fg">How we calculate this</summary>
          <p className="mt-3 leading-relaxed">
            enquiries × close rate × job value × uplift. Harvard Business Review found firms that respond within an hour are nearly 7× more likely
            to qualify a lead than those that wait longer. We deliberately use a far more cautious uplift: +50% for &ldquo;a few hours&rdquo;, +100%
            for &ldquo;next day&rdquo;, and 0% if you already reply within an hour. This is an estimate, not a promise.{" "}
            <a className="underline underline-offset-2" href="https://hbr.org/2011/03/the-short-life-of-online-sales-leads" target="_blank" rel="noopener">Source: HBR, 2011</a>
          </p>
        </details>
      </div>
    </div>
  );
}
