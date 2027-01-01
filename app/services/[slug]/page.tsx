import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { site } from "@/lib/site";
import { catalogue } from "@/lib/services";
import { Nav, WhatsAppIcon, WhatsAppFab } from "@/components/client";

export const generateStaticParams = () => catalogue.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = catalogue.find((x) => x.slug === slug);
  return c ? { title: `${c.name} | ${site.name}`, description: c.short, alternates: { canonical: `/services/${c.slug}` } } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = catalogue.find((x) => x.slug === slug);
  if (!c) notFound();
  const related = catalogue.filter((x) => x.slug !== c.slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: c.name, description: c.intro, provider: { "@type": "Organization", name: site.name, url: site.url, telephone: site.phone }, areaServed: ["PK", "AE", "SA", "GB", "US"] },
      { "@type": "FAQPage", mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <>
      <Nav name={site.name} />
      <main className="pt-28 md:pt-36">
        <section className="wrap max-w-4xl">
          <Link href="/#automations" className="text-[14px] text-muted hover:text-fg">← All services</Link>
          <p className="mt-10 text-4xl" aria-hidden="true">{c.icon}</p>
          <h1 className="h-display mt-4 !text-[clamp(2.4rem,1.5rem+4vw,4.5rem)]">{c.name}</h1>
          <p className="mt-6 text-xl text-muted max-w-2xl">{c.intro}</p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> Ask about this on WhatsApp</a>
            <Link href="/#audit" className="btn btn-ghost">Get a free AI audit</Link>
          </div>
        </section>

        <section className="wrap max-w-4xl mt-20 grid md:grid-cols-2 gap-4">
          <div className="card p-7">
            <p className="eyebrow">What&apos;s included</p>
            <ul className="mt-5 space-y-3 text-[15px]">{c.includes.map((x) => <li key={x} className="flex gap-3"><span className="text-accent-text">✓</span>{x}</li>)}</ul>
          </div>
          <div className="card p-7">
            <p className="eyebrow">How it works</p>
            <ol className="mt-5 space-y-4 text-[15px]">{c.steps.map((x, i) => <li key={x} className="flex gap-3"><span className="font-mono text-accent-text">0{i + 1}</span>{x}</li>)}</ol>
            <p className="mt-6 text-[14px] text-muted">Fixed price, quoted within 24 hours. Most builds go live in 14 days.</p>
          </div>
        </section>

        <section className="wrap max-w-4xl mt-16">
          <p className="eyebrow">Examples</p>
          <div className="mt-5 grid sm:grid-cols-3 gap-3">{c.uses.map((u) => <div key={u} className="card p-5 text-[15px]">{u}</div>)}</div>
        </section>

        <section className="wrap max-w-4xl mt-16">
          <p className="eyebrow">Questions</p>
          <div className="mt-3 divide-y divide-line border-y border-line">
            {c.faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex items-center justify-between gap-6 text-lg font-medium">{f.q}<span className="faq-plus text-2xl font-light text-muted transition-transform" aria-hidden="true">+</span></summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="wrap max-w-4xl mt-16">
          <div className="card p-8 md:p-10 relative overflow-hidden">
            <div className="absolute inset-0 hero-glow opacity-70" aria-hidden="true" />
            <div className="relative">
              <h2 className="h-section !text-[clamp(1.8rem,1.2rem+2vw,2.75rem)]">Want {c.name.toLowerCase()} for your business?</h2>
              <p className="mt-3 text-muted">Tell us what you do. We&apos;ll reply with a plan and a fixed quote within 24 hours.</p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> WhatsApp us</a>
                <Link href="/#book" className="btn btn-ghost">Use the contact form</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap max-w-4xl mt-16 pb-24">
          <p className="eyebrow">Related services</p>
          <div className="mt-5 grid sm:grid-cols-3 gap-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}`} className="card p-5">
                <span aria-hidden="true">{r.icon}</span>
                <p className="mt-2 font-semibold">{r.name}</p>
                <p className="mt-1 text-[14px] text-muted">{r.short}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <WhatsAppFab />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
