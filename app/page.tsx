import Link from "next/link";
import Image from "next/image";
import { site, services, faqs } from "@/lib/site";
import { catalogue, industriesServed, integrations } from "@/lib/services";
import { Nav, Reveal, PerfBadge, ContactForm, Calendly, Logo, WhatsAppIcon, WhatsAppFab } from "@/components/client";
import HeroAgent from "@/components/HeroAgent";
import Calculator from "@/components/Calculator";
import Showcase from "@/components/Showcase";
import ClientWork from "@/components/ClientWork";

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" className="mt-1 shrink-0 text-accent-text" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);

function Head({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <Reveal className="max-w-3xl mb-12 md:mb-16">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h-section mt-4">{title}</h2>
      {sub && <p className="mt-5 text-muted text-lg max-w-2xl">{sub}</p>}
    </Reveal>
  );
}

const problems = [
  { n: "62%", t: "of calls to small businesses go unanswered.", fix: "Our agent picks up every call, day or night.", src: "411 Locals study" },
  { n: "42 hrs", t: "is how long the average company takes to reply to a web lead.", fix: "Our agent replies in seconds, while the lead is still interested.", src: "Harvard Business Review, 2011" },
  { n: "53%", t: "of mobile visitors leave if a page takes over 3 seconds to load.", fix: "Our sites load in under 2 seconds.", src: "Google, 2016" },
];

const steps = [
  { d: "Day 0", t: "Strategy call", p: "20 minutes. We look at where your leads come from and where they're lost." },
  { d: "Day 2", t: "Blueprint & fixed quote", p: "A clear plan and one price. If it doesn't make sense, we'll tell you." },
  { d: "Days 3–12", t: "Build with weekly previews", p: "You see and test real progress every week. No black box." },
  { d: "Day 14", t: "Launch & train", p: "We go live, train your team in one short call, and watch it closely." },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", name: site.name, url: site.url, telephone: site.phone, founder: { "@type": "Person", "@id": `${site.url}${site.founder.slug}#person`, name: site.founder.name, jobTitle: site.founder.title, url: `${site.url}${site.founder.slug}` }, numberOfEmployees: { "@type": "QuantitativeValue", value: site.teamSize }, areaServed: ["PK", "AE", "SA", "GB", "US"], contactPoint: { "@type": "ContactPoint", telephone: site.phone, contactType: "sales", availableLanguage: ["English", "Urdu", "Arabic"] } },
      ...catalogue.map((s) => ({ "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}`, provider: { "@type": "Organization", name: site.name }, description: s.short })),
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] btn btn-primary">Skip to content</a>
      <Nav name={site.name} />
      <main id="main">
        {/* HERO */}
        <section id="top" className="relative overflow-hidden pt-28 md:pt-40 pb-20 md:pb-32">
          <div className="absolute inset-0 hero-glow" aria-hidden="true" />
          <div className="absolute inset-0 grid-lines opacity-60" aria-hidden="true" />
          <div className="wrap relative grid lg:grid-cols-[1.15fr_1fr] gap-14 lg:gap-16 items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[13px] text-muted">
                <span className="live-dot" aria-hidden="true" /> Serving Pakistan · UAE · Saudi Arabia · UK · US
              </p>
              <h1 className="h-display mt-6">
                Every lead answered in <span className="serif text-accent-text">30&nbsp;seconds.</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-muted max-w-xl">
                AI agents, automation and fast websites for clinics, real estate and service businesses, so every enquiry gets answered, followed up and booked.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <a href="#book" className="btn btn-primary">Book a free strategy call <span aria-hidden="true">→</span></a>
<a href="#audit" className="btn btn-ghost">Get a free AI audit</a>
              </div>
              <p className="mt-6 font-mono text-[12px] tracking-wide text-faint">Fixed price · Live in 14 days · You own everything</p>
              <a href="#demo" className="mt-4 inline-block text-[14px] text-muted underline underline-offset-4 hover:text-fg lg:hidden">Or try the live AI agent below ↓</a>
            </div>
            <HeroAgent />
          </div>
        </section>

        {/* PROBLEM */}
        <section className="section border-t border-line">
          <div className="wrap">
            <Head eyebrow="The problem" title={<>Right now, good leads are <span className="serif">slipping away.</span></>} sub="Not because your service is bad. Because nobody answered fast enough." />
            <div className="grid md:grid-cols-3 gap-4">
              {problems.map((p, i) => (
                <Reveal key={p.n} delay={i} className="card p-7 md:p-8 flex flex-col">
                  <p className="text-[clamp(3rem,5vw,4rem)] font-semibold tracking-[-0.045em] leading-none">{p.n}</p>
                  <p className="mt-4 text-[17px]">{p.t}</p>
                  <p className="mt-6 pt-6 border-t border-line text-muted text-[15px] flex gap-2"><Check />{p.fix}</p>
                  <p className="mt-auto pt-6 font-mono text-[11px] text-faint">Source: {p.src}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="section border-t border-line">
          <div className="wrap">
            <Head eyebrow="Projects" title={<>Don&apos;t take our word for it. <span className="serif">Try them.</span></>} sub="Four working AI systems. Click one, then use it like a customer would." />
            <Reveal><Showcase /></Reveal>
          </div>
        </section>

        {/* CLIENT WORK */}
        <section id="clients" className="section border-t border-line">
          <div className="wrap">
            <Head eyebrow="Client work" title={<>Delivered for clients in <span className="serif">Saudi Arabia and beyond.</span></>} sub="Websites, ERPs and operations systems our team has built and launched. Click any project to see it live." />
            <ClientWork />
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section border-t border-line">
          <div className="wrap">
            <Head eyebrow="Services" title={<>Three ways we <span className="serif">grow</span> your bookings.</>} sub="Fixed price, agreed upfront. Clear timelines. Pick one, or combine them." />
            <div className="grid md:grid-cols-3 gap-4 items-stretch">
              {services.map((s, i) => (
                <Reveal key={s.id} delay={i} className={`card p-7 md:p-8 flex flex-col relative ${s.featured ? "border-accent/50 bg-gradient-to-b from-accent/[.08] to-transparent md:-my-4 md:py-12" : ""}`}>
                  {s.featured && <span className="absolute top-5 right-5 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-ink">Most chosen</span>}
                  <h3 className="text-2xl font-semibold tracking-tight">{s.name}</h3>
                  <p className="mt-2 text-muted text-[15px] min-h-[48px]">{s.for}</p>
                  <p className="mt-6 text-2xl font-semibold tracking-tight">{s.price}</p>
                  <p className="text-[13px] text-muted">Quote within 24 hours</p>
                  <p className="font-mono text-[12px] text-faint mt-1">{s.timeline}</p>
                  <ul className="mt-6 space-y-3 text-[15px]">
                    {s.items.map((it) => <li key={it} className="flex gap-3"><Check />{it}</li>)}
                  </ul>
                  <a href="#book" className={`btn mt-8 ${s.featured ? "btn-primary" : "btn-ghost"}`}>Get a fixed quote</a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* FULL CATALOGUE */}
        <section id="automations" className="section border-t border-line">
          <div className="wrap">
            <Head eyebrow="What we automate" title={<>Nine ways AI can <span className="serif">work for you.</span></>} sub="Every service is built around your business, and every one can be combined with a website or agent." />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {catalogue.map((c, i) => (
                <Reveal key={c.slug} delay={i % 3}>
                  <Link href={`/services/${c.slug}`} className="card group p-6 md:p-7 flex flex-col h-full">
                    <span className="grid size-11 place-items-center rounded-xl bg-fg/[.05] text-xl" aria-hidden="true">{c.icon}</span>
                    <h3 className="mt-5 text-xl font-semibold tracking-tight">{c.name}</h3>
                    <p className="mt-2 text-muted text-[15px]">{c.short}</p>
                    <ul className="mt-4 space-y-1.5 text-[14px]">{c.bullets.map((b) => <li key={b} className="flex gap-2"><Check />{b}</li>)}</ul>
                    <p className="mt-auto pt-5 text-[14px] text-accent-text">Learn more <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span></p>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CALCULATOR */}
        <section className="section border-t border-line">
          <div className="wrap">
            <Head eyebrow="Missed-lead calculator" title={<>What slow replies are <span className="serif">costing you.</span></>} sub="Move the sliders. The maths is shown, and it's deliberately cautious." />
            <Reveal><Calculator /></Reveal>
          </div>
        </section>

        {/* FREE AI AUDIT */}
        <section id="audit" className="section border-t border-line relative overflow-hidden">
          <div className="absolute inset-0 hero-glow opacity-60" aria-hidden="true" />
          <div className="wrap relative grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
            <Reveal>
              <p className="eyebrow">Free AI audit</p>
              <h2 className="h-section mt-4">We&apos;ll find where you&apos;re <span className="serif">losing leads.</span> Free.</h2>
              <p className="mt-5 text-lg text-muted max-w-xl">Send us your website or business WhatsApp. Within 48 hours you get a short video walkthrough and a one-page report with the three automations that would pay for themselves first. No cost, no obligation.</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href={site.whatsappAudit} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> Request my free audit</a>
                <a href="#book" className="btn btn-ghost">Or use the form</a>
              </div>
            </Reveal>
            <Reveal delay={1} className="card p-6 md:p-8">
              <p className="eyebrow">What we check</p>
              <ul className="mt-5 space-y-4 text-[15px]">
                {[
                  ["Mystery-shop test", "We message and call you like a real customer and time how long a reply takes."],
                  ["Website check", "Speed, mobile experience, and how easy it is to enquire or book."],
                  ["Google Maps and reviews", "How you rank nearby and how you compare with local competitors."],
                  ["Your 3 quick wins", "The automations with the fastest payback, ranked, with a fixed quote if you want them."],
                ].map(([t, d]) => <li key={t} className="flex gap-3"><Check /><span><span className="font-semibold">{t}.</span> <span className="text-muted">{d}</span></span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="section border-t border-line">
          <div className="wrap">
            <Head eyebrow="Process" title={<>From first call to live in <span className="serif">14 days.</span></>} />
            <div className="grid md:grid-cols-4 gap-8 md:gap-6 relative">
              <div className="hidden md:block absolute top-[11px] left-0 right-0 h-px bg-line" aria-hidden="true" />
              <div className="md:hidden absolute top-0 bottom-0 left-[11px] w-px bg-line" aria-hidden="true" />
              {steps.map((s, i) => (
                <Reveal key={s.t} delay={i} className="relative pl-10 md:pl-0">
                  <div>
                    <span className="absolute left-0 md:static grid size-6 place-items-center rounded-full border border-line-2 bg-bg font-mono text-[11px]">{i + 1}</span>
                    <p className="md:mt-6 font-mono text-[12px] text-accent-text">{s.d}</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight">{s.t}</h3>
                    <p className="mt-2 text-muted text-[15px]">{s.p}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES + INTEGRATIONS */}
        <section className="section border-t border-line">
          <div className="wrap grid lg:grid-cols-2 gap-12">
            <Reveal>
              <p className="eyebrow">Industries we serve</p>
              <h2 className="h-section mt-4 !text-[clamp(1.75rem,1.2rem+2vw,2.75rem)]">Built for businesses that <span className="serif">live on enquiries.</span></h2>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {industriesServed.map(([i, t]) => <div key={t} className="card px-4 py-3.5 flex items-center gap-3 text-[15px]"><span aria-hidden="true">{i}</span>{t}</div>)}
              </div>
            </Reveal>
            <Reveal delay={1}>
              <p className="eyebrow">Works with your tools</p>
              <h2 className="h-section mt-4 !text-[clamp(1.75rem,1.2rem+2vw,2.75rem)]">Plugs into what you <span className="serif">already use.</span></h2>
              <div className="mt-8 flex flex-wrap gap-2">
                {integrations.map((t) => <span key={t} className="rounded-full border border-line px-3.5 py-1.5 text-[14px] text-muted">{t}</span>)}
              </div>
              <p className="mt-6 text-[14px] text-faint">Using something else? If it has an API, we can usually connect it.</p>
            </Reveal>
          </div>
        </section>

        {/* WHY US */}
        <section className="section border-t border-line">
          <div className="wrap grid lg:grid-cols-[1fr_1.2fr] gap-4">
            <Reveal className="card p-7 md:p-10 flex flex-col">
              <p className="eyebrow">Talk to a human</p>
              <h3 className="mt-6 text-3xl font-semibold tracking-tight leading-tight">Real people behind <span className="serif">every agent.</span></h3>
              <p className="mt-4 text-muted text-[16px]">A team of {site.teamSize} led by Founder &amp; CEO <Link href={site.founder.slug} className="text-fg underline underline-offset-4">{site.founder.name}</Link>. You talk directly to the people building your system. No account managers, no hand-offs. Message us on WhatsApp and get a reply the same day.</p>
              <div className="mt-auto pt-8 flex flex-col sm:flex-row gap-3">
                <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> WhatsApp us</a>
                <a href={site.phoneHref} className="btn btn-ghost">📞 {site.phone}</a>
              </div>
            </Reveal>
            <div className="grid gap-4">
              {[
                ["Fixed price, agreed upfront", "The quote you get is the price you pay. No hourly billing, no surprise invoices."],
                ["Live in 14 days", "Weekly previews keep us on schedule, and you see real progress, not slide decks."],
                ["30 days of free support", "After launch we watch every conversation, fix anything, and tune it to your customers."],
              ].map(([t, p], i) => (
                <Reveal key={t} delay={i} className="card p-7 md:p-8 flex gap-5">
                  <span className="font-mono text-[12px] text-accent-text pt-1.5">0{i + 1}</span>
                  <div><h3 className="text-xl font-semibold tracking-tight">{t}</h3><p className="mt-2 text-muted text-[15px]">{p}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section id="founder" className="section border-t border-line">
          <div className="wrap">
            <Head eyebrow="Leadership" title={<>Meet the <span className="serif">founder.</span></>} />
            <Reveal className="card overflow-hidden grid md:grid-cols-[minmax(0,340px)_1fr]">
              <div className="relative min-h-[380px] bg-bg-2">
                <Image src={site.founder.photo} alt={`${site.founder.name}, ${site.founder.title} of ${site.name}`} fill sizes="(min-width: 768px) 340px, 100vw" className="object-cover object-[45%_20%]" />
              </div>
              <div className="p-7 md:p-12 flex flex-col">
                <p className="font-mono text-[12px] text-accent-text">{site.founder.title}</p>
                <h3 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">{site.founder.name}</h3>
                <p className="mt-5 text-[17px] leading-relaxed">{site.founder.bio[0]}</p>
                <p className="mt-4 text-muted text-[16px] leading-relaxed">{site.founder.bio[1]} He works with international clients, including companies in Saudi Arabia.</p>
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
                  {[[String(site.teamSize), "Team members"], ["3", "Companies founded"], ["5", "Markets served"]].map(([n, t]) => (
                    <div key={t}><p className="text-3xl font-semibold tracking-tight">{n}</p><p className="text-[13px] text-muted">{t}</p></div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={site.founder.slug} className="btn btn-ghost !h-11 text-[14px]">Read full profile <span aria-hidden="true">→</span></Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section border-t border-line">
          <div className="wrap grid lg:grid-cols-[1fr_1.6fr] gap-12">
            <Head eyebrow="FAQ" title={<>Straight <span className="serif">answers.</span></>} sub="Can't find yours? Ask it on the call. That's what it's for." />
            <div className="divide-y divide-line border-y border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group py-6">
                  <summary className="flex items-center justify-between gap-6 text-lg font-medium">
                    {f.q}
                    <span className="faq-plus text-2xl font-light text-muted transition-transform duration-200" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-muted max-w-2xl">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section id="book" className="section border-t border-line relative overflow-hidden">
          <div className="absolute inset-0 hero-glow opacity-70" aria-hidden="true" />
          <div className="wrap relative grid lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
            <Reveal>
              <p className="eyebrow">Book a call</p>
              <h2 className="h-display mt-4 !text-[clamp(2.5rem,1.5rem+4vw,4.75rem)]">
                Your next lead is coming. <span className="serif text-accent-text">Let&apos;s answer it.</span>
              </h2>
              <p className="mt-6 text-lg text-muted max-w-xl">
                A free 20-minute call. You&apos;ll leave with a clear plan for your business, even if you never hire us.
              </p>
              <ul className="mt-8 space-y-3 text-[15px]">
                {["Where you're losing leads today", "What an agent or new site would fix", "A fixed price and timeline"].map((t) => <li key={t} className="flex gap-3"><Check />{t}</li>)}
              </ul>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> Chat on WhatsApp</a>
                <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
              </div>
              {site.calendly && <div className="mt-10"><Calendly url={site.calendly} /></div>}
            </Reveal>
            <Reveal delay={1}><ContactForm /></Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-12">
        <div className="wrap flex flex-col md:flex-row gap-8 md:items-center justify-between">
          <div>
            <p className="flex items-center gap-2.5 font-semibold"><Logo /> {site.name}</p>
            <p className="mt-2 text-[14px] text-faint">AI agents, automation and websites · Pakistan · GCC · UK · US</p>
            <p className="mt-1 text-[14px] text-faint">Founded by <Link href={site.founder.slug} className="hover:text-fg underline underline-offset-4">{site.founder.name}</Link>, Founder &amp; CEO</p>
          </div>
          <PerfBadge />
          <div className="flex gap-6 text-[14px] text-muted">
            <a href={site.whatsapp} target="_blank" rel="noopener" className="hover:text-fg">WhatsApp</a>
            <a href={site.phoneHref} className="hover:text-fg">{site.phone}</a>
            <Link href={site.founder.slug} className="hover:text-fg">Founder: {site.founder.name}</Link>
            <Link href="/privacy" className="hover:text-fg">Privacy</Link>
          </div>
        </div>
        <p className="wrap mt-10 text-[12px] text-faint">© {new Date().getFullYear()} {site.name}. Business names in the project showcases are examples.</p>
      </footer>

      <WhatsAppFab />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
