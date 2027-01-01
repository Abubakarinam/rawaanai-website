"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { work } from "@/lib/site";
import { track } from "./client";

const DemoFor = dynamic(() => import("./demos").then((m) => m.DemoFor), {
  ssr: false,
  loading: () => <div className="h-[460px] rounded-2xl border border-line animate-pulse bg-fg/[.03]" />,
});

export default function Showcase() {
  const [i, setI] = useState(0);
  const w = work[i];
  const go = (n: number) => { const k = (n + work.length) % work.length; setI(k); track("project_tab", { slug: work[k].slug }); };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[13px]"><span className="live-dot" aria-hidden="true" /> {work.length} live projects</span>
        <span className="text-muted text-[15px]">Pick one and try it yourself 👇</span>
      </div>
      <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" aria-label="Projects">
        {work.map((x, k) => (
          <button key={x.slug} role="tab" aria-selected={i === k} onClick={() => go(k)}
            className={`card p-4 text-left transition-all ${i === k ? "!border-accent bg-accent/[.07] shadow-[0_0_0_1px_var(--accent)]" : "hover:-translate-y-0.5"}`}>
            <span className="text-2xl" aria-hidden="true">{x.icon}</span>
            <p className="mt-2 font-mono text-[10.5px] uppercase tracking-wider text-faint">Project {k + 1}</p>
            <p className="mt-1 text-[15px] font-semibold leading-snug">{x.label}</p>
            <p className="mt-1 text-[12.5px] text-muted">{x.title} · demo</p>
            <p className={`mt-3 text-[12.5px] font-medium ${i === k ? "text-accent-text" : "text-muted"}`}>{i === k ? "● Now showing" : "Try it live →"}</p>
          </button>
        ))}
      </div>

      <div className="card mt-6 p-4 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-faint">Project {i + 1} of {work.length} · {w.tag}</p>
            <h3 className="mt-1 text-xl md:text-2xl font-semibold tracking-tight">{w.icon} {w.label}</h3>
            <p className="mt-1 text-[14px] text-accent-text">💡 {w.hint}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => go(i - 1)} className="btn btn-ghost !h-10 !px-4 text-[14px]" aria-label="Previous project">← Prev</button>
            <button onClick={() => go(i + 1)} className="btn btn-ghost !h-10 !px-4 text-[14px]" aria-label="Next project">Next →</button>
          </div>
        </div>
        <DemoFor key={w.slug} kind={w.kind} />
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 px-1 text-[14px]">
          {[["Problem", w.problem], ["What we built", w.built], ["Stack", w.stack.join(" · ")], ["Result it's built for", w.impact]].map(([t, d]) => (
            <div key={t} className="border-t border-line pt-3"><p className="eyebrow">{t}</p><p className="mt-1.5 text-muted">{d}</p></div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3 px-1">
          <Link href={`/work/${w.slug}`} className="btn btn-ghost !h-11 text-[14px]">Open full project page</Link>
          <a href="#book" className="btn btn-primary !h-11 text-[14px]">I want one like this</a>
        </div>
      </div>
    </div>
  );
}
