"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

declare global {
  interface Window { plausible?: (e: string, o?: { props?: Record<string, string> }) => void }
}
export const track = (e: string, props?: Record<string, string>) => window.plausible?.(e, props ? { props } : undefined);

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        className={className}
        initial={reduce ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: delay * 0.06 }}
      >
        {children}
      </m.div>
    </LazyMotion>
  );
}

export function Nav({ name }: { name: string }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 border-b ${
        scrolled ? "bg-bg/70 backdrop-blur-xl border-line" : "border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <Link href="/#top" className="flex items-center gap-2.5 font-semibold tracking-tight text-[15px]">
          <Logo /> {name}
        </Link>
        <div className="hidden md:flex items-center gap-8 text-[14px] text-muted">
          {[["Projects", "/#work"], ["Services", "/#services"], ["Process", "/#process"], ["Founder", site.founder.slug], ["FAQ", "/#faq"]].map(([l, href]) => (
            <Link key={l} href={href} className="hover:text-fg transition-colors">{l}</Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link href="/#audit" className="hidden lg:inline-flex btn btn-ghost !h-10 !px-4 text-[14px]">Free AI audit</Link>
          <Link href="/#book" className="btn btn-primary !h-10 !px-4 text-[14px]" onClick={() => track("cta_click", { where: "nav" })}>
            Book a call
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function Logo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="7" fill="none" stroke="currentColor" strokeOpacity=".35" />
      <path d="M8 17V7h4.6a3.2 3.2 0 0 1 0 6.4H8m4.3 0 4.2 3.6" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Real measurement of this page load on the visitor's own device. */
export function PerfBadge() {
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    const read = () => {
      const n = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (n && n.loadEventEnd > 0) setMs(Math.round(n.loadEventEnd));
      else setTimeout(read, 300);
    };
    read();
  }, []);
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-line px-4 py-2 font-mono text-[12px] text-muted">
      <span className="live-dot" aria-hidden="true" />
      {ms === null ? "Measuring this page's load time…" : `This page fully loaded in ${(ms / 1000).toFixed(2)}s on your device`}
    </div>
  );
}

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const body = new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>).toString();
    const r = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body }).catch(() => null);
    setState(r?.ok ? "sent" : "error");
    if (r?.ok) track("lead_form_sent");
  }
  if (state === "sent")
    return (
      <div className="card p-8 text-center" role="status">
        <p className="text-xl font-semibold">Thanks, you&apos;ll hear back within one business day.</p>
        <p className="mt-2 text-muted">Usually much sooner, often on WhatsApp.</p>
      </div>
    );
  const field = "w-full h-12 rounded-xl border border-line bg-bg-2 px-4 text-[16px] placeholder:text-faint focus:border-line-2 outline-none";
  return (
    <form name="contact" onSubmit={submit} className="card p-6 md:p-8 grid gap-4">
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden"><label>Leave this empty <input name="bot-field" /></label></p>
      <label className="grid gap-1.5 text-[14px] text-muted">Name<input required name="name" autoComplete="name" className={field} placeholder="Your name" /></label>
      <label className="grid gap-1.5 text-[14px] text-muted">WhatsApp number<input required type="tel" name="phone" autoComplete="tel" className={field} placeholder="+92 300 1234567" /></label>
      <label className="grid gap-1.5 text-[14px] text-muted">Email (optional)<input type="email" name="email" autoComplete="email" className={field} placeholder="you@business.com" /></label>
      <label className="grid gap-1.5 text-[14px] text-muted">Business website or Instagram<input name="website" className={field} placeholder="yourbusiness.com" /></label>
      <label className="grid gap-1.5 text-[14px] text-muted">I&apos;m interested in
        <select name="interest" className={field} defaultValue="Free AI audit">
          {["Free AI audit", "AI agent / chatbot", "WhatsApp automation", "New website", "Not sure yet"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <button className="btn btn-primary mt-2 w-full" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send, and we'll reply within 24 hours"}
      </button>
      {state === "error" && <p className="text-[14px] text-red-400" role="alert">Something went wrong. Message us on WhatsApp instead and we&apos;ll reply fast.</p>}
      <p className="text-[13px] text-faint text-center">No spam. One reply from a human.</p>
    </form>
  );
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7A11.8 11.8 0 0 0 24 12c0-3.2-1.2-6.1-3.6-8.4z" />
    </svg>
  );
}

export function WhatsAppFab() {
  return (
    <a href={site.whatsapp} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { where: "fab" })} aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-5px_rgba(37,211,102,.6)] transition-transform hover:scale-105">
      <WhatsAppIcon size={28} />
    </a>
  );
}

export function Calendly({ url }: { url: string }) {
  const [show, setShow] = useState(false);
  if (!url) return null;
  return show ? (
    <iframe src={url} title="Book a call" className="w-full h-[680px] rounded-2xl border border-line bg-white" loading="lazy" />
  ) : (
    <button onClick={() => { setShow(true); track("calendar_opened"); }} className="btn btn-primary w-full">Pick a time in the calendar</button>
  );
}
