import Link from "next/link";
import type { Metadata } from "next";
import { site, work } from "@/lib/site";
import { catalogue } from "@/lib/services";
import { Nav, WhatsAppIcon, WhatsAppFab } from "@/components/client";

const f = site.founder;
const pageUrl = `${site.url}${f.slug}`;
const summary = `${f.name} (also known as ${f.alternateName}) is the founder of ${site.name}, a Pakistan-based agency that builds AI agents, business automation and fast websites for local service businesses in Pakistan, the UAE, Saudi Arabia, the UK and the US.`;

export const metadata: Metadata = {
  title: `${f.name} | Founder of ${site.name}`,
  description: summary,
  alternates: { canonical: f.slug },
  openGraph: { title: `${f.name}, Founder of ${site.name}`, description: summary, type: "profile", url: pageUrl },
};

const faqs = [
  { q: `Who is ${f.name}?`, a: summary },
  { q: `What does ${f.name} do?`, a: `${f.name} designs and builds AI agents (chat, WhatsApp and voice), business process automation and conversion-focused websites. His work helps clinics, real estate teams and home-service businesses answer every enquiry quickly and turn more leads into bookings.` },
  { q: `Which company did ${f.name} found?`, a: `${f.name} is the founder of ${site.name} (${site.url}), an AI agent and website agency for local businesses.` },
  { q: `Where is ${f.name} based?`, a: `${f.name} is based in ${f.location} and works with clients in Pakistan, the Gulf (UAE and Saudi Arabia), the UK and the US.` },
  { q: `How can I contact ${f.name}?`, a: `You can reach ${f.name} by phone or WhatsApp on ${site.phone}, or by email at ${site.email}.` },
];

export default function Founder() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage", "@id": `${pageUrl}#page`, url: pageUrl, name: `${f.name}, Founder of ${site.name}`,
        mainEntity: { "@id": `${pageUrl}#person` }, dateModified: "2027-01-01",
      },
      {
        "@type": "Person", "@id": `${pageUrl}#person`, name: f.name, alternateName: f.alternateName, url: pageUrl,
        jobTitle: "Founder", description: summary, telephone: site.phone, email: `mailto:${site.email}`,
        nationality: { "@type": "Country", name: "Pakistan" }, homeLocation: { "@type": "Country", name: f.location },
        worksFor: { "@type": "Organization", name: site.name, url: site.url },
        knowsAbout: ["Artificial intelligence", "AI agents", "AI chatbots", "WhatsApp automation", "Voice AI receptionists", "Business process automation", "Web development", "Next.js", "Lead generation", "Local business marketing"],
        ...(f.sameAs.length ? { sameAs: f.sameAs } : {}),
      },
      { "@type": "Organization", name: site.name, url: site.url, founder: { "@id": `${pageUrl}#person` }, telephone: site.phone },
      { "@type": "FAQPage", mainEntity: faqs.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) },
    ],
  };

  return (
    <>
      <Nav name={site.name} />
      <main className="pt-28 md:pt-36 pb-24">
        <article className="wrap max-w-4xl">
          <header className="grid md:grid-cols-[auto_1fr] gap-8 items-center">
            <div className="size-28 md:size-36 rounded-full bg-gradient-to-br from-accent to-fg/20 grid place-items-center text-4xl md:text-5xl font-semibold text-accent-ink" aria-hidden="true">AK</div>
            <div>
              <p className="eyebrow">Founder · {site.name}</p>
              <h1 className="h-display mt-3 !text-[clamp(2.6rem,1.6rem+4vw,4.75rem)]">{f.name}</h1>
              <p className="mt-3 text-lg text-muted">Founder of {site.name} · AI agents, automation and websites · {f.location}</p>
            </div>
          </header>

          <section className="mt-14 space-y-5 text-[18px] leading-relaxed">
            <h2 className="sr-only">About {f.name}</h2>
            <p><strong>{f.name}</strong> (also known as {f.alternateName}) is the founder of <Link href="/" className="underline underline-offset-4">{site.name}</Link>, an agency based in {f.location} that builds AI agents, business automation and fast, high-converting websites for local service businesses.</p>
            <p className="text-muted">{f.name} built {site.name} around one simple problem: good businesses losing customers because nobody answered a call, a WhatsApp message or a website enquiry fast enough. His agents reply in seconds, qualify leads, book appointments and hand warm customers to the business owner with a short summary.</p>
            <p className="text-muted">He works with clinics and dentists, real estate agencies, home-service companies, salons, restaurants and online stores in Pakistan, the UAE, Saudi Arabia, the UK and the US. His projects combine AI chat and voice agents, WhatsApp Business automation, CRM and calendar integrations, and modern websites built with Next.js.</p>
            <p className="text-muted">{f.name} believes in fixed prices, fast delivery (most projects go live in about 14 days) and honest results: clients own their code, their data and their leads from day one.</p>
          </section>

          <section className="mt-14 card p-6 md:p-8">
            <h2 className="eyebrow">Quick facts</h2>
            <dl className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-4 text-[15px]">
              {[
                ["Name", f.name],
                ["Also known as", f.alternateName],
                ["Role", `Founder, ${site.name}`],
                ["Based in", f.location],
                ["Works in", "Pakistan · UAE · Saudi Arabia · UK · US"],
                ["Focus", "AI agents, WhatsApp automation, voice AI, websites"],
                ["Phone / WhatsApp", site.phone],
                ["Email", site.email],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-line pt-3"><dt className="text-faint text-[13px]">{k}</dt><dd className="mt-0.5 font-medium break-words">{v}</dd></div>
              ))}
            </dl>
          </section>

          <section className="mt-14">
            <h2 className="h-section !text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)]">What {f.name} builds</h2>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              {work.map((w) => (
                <Link key={w.slug} href={`/work/${w.slug}`} className="card p-5">
                  <p className="text-[15px] font-semibold">{w.icon} {w.label}</p>
                  <p className="mt-1 text-[14px] text-muted">{w.built}</p>
                </Link>
              ))}
            </div>
            <p className="mt-6 text-[15px] text-muted">Services: {catalogue.map((c, i) => <span key={c.slug}>{i ? ", " : ""}<Link href={`/services/${c.slug}`} className="underline underline-offset-4 hover:text-fg">{c.name}</Link></span>)}.</p>
          </section>

          <section className="mt-14">
            <h2 className="h-section !text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)]">Questions about {f.name}</h2>
            <div className="mt-4 divide-y divide-line border-y border-line">
              {faqs.map((x) => (
                <div key={x.q} className="py-5">
                  <h3 className="text-lg font-medium">{x.q}</h3>
                  <p className="mt-2 text-muted">{x.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14 card p-8 md:p-10 relative overflow-hidden">
            <div className="absolute inset-0 hero-glow opacity-70" aria-hidden="true" />
            <div className="relative">
              <h2 className="h-section !text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)]">Contact {f.name}</h2>
              <p className="mt-3 text-muted">For AI agents, automation or a new website, message him directly.</p>
              <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3">
                <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> WhatsApp {site.phone}</a>
                <a href={site.phoneHref} className="btn btn-ghost">📞 Call {site.phone}</a>
                <a href={`mailto:${site.email}`} className="btn btn-ghost">✉️ {site.email}</a>
              </div>
            </div>
          </section>
        </article>
      </main>
      <WhatsAppFab />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
