import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { site, clientWork } from "@/lib/site";
import { Nav, WhatsAppIcon, WhatsAppFab } from "@/components/client";

const f = site.founder;
const pageUrl = `${site.url}${f.slug}`;

export const metadata: Metadata = {
  title: `${f.name} | ${f.title}, ${site.name}`,
  description: f.bio[0],
  alternates: { canonical: f.slug },
  openGraph: { title: `${f.name}, ${f.title} of ${site.name}`, description: f.bio[0], type: "profile", url: pageUrl },
};

export default function Founder() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfilePage", "@id": `${pageUrl}#page`, url: pageUrl, name: `${f.name}, ${f.title} of ${site.name}`, mainEntity: { "@id": `${pageUrl}#person` } },
      {
        "@type": "Person", "@id": `${pageUrl}#person`, name: f.name, url: pageUrl, jobTitle: `${f.title}, ${site.name}`, image: `${site.url}${f.photo}`,
        description: f.bio.join(" "), telephone: site.phone, email: `mailto:${site.email}`,
        nationality: { "@type": "Country", name: "Pakistan" },
        worksFor: { "@type": "Organization", name: site.name, url: site.url },
        founderOf: f.ventures.map((v) => ({ "@type": "Organization", name: v.name, url: v.url.startsWith("http") ? v.url : site.url })),
        knowsAbout: ["Entrepreneurship", "ERP systems", "Fleet management software", "Artificial intelligence", "AI agents", "Business automation", "E-commerce", "Digital transformation"],
        ...(f.sameAs.length ? { sameAs: f.sameAs } : {}),
      },
      { "@type": "Organization", name: site.name, url: site.url, founder: { "@id": `${pageUrl}#person` }, numberOfEmployees: { "@type": "QuantitativeValue", value: site.teamSize } },
    ],
  };

  return (
    <>
      <Nav name={site.name} />
      <main>
        <section className="relative overflow-hidden pt-32 md:pt-44 pb-20 md:pb-28">
          <div className="absolute inset-0 hero-glow" aria-hidden="true" />
          <div className="wrap relative grid lg:grid-cols-[1.3fr_1fr] gap-14 items-center">
            <div>
              <p className="eyebrow">Leadership</p>
              <h1 className="h-display mt-5">{f.name}</h1>
              <p className="mt-4 text-xl md:text-2xl font-medium">{f.title}, {site.name}</p>
              <p className="mt-6 text-lg md:text-xl text-muted max-w-xl">{f.headline}</p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> Contact {f.name.split(" ")[0]}</a>
                <Link href="/" className="btn btn-ghost">About {site.name}</Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="relative aspect-[4/5] rounded-[28px] border border-line-2 overflow-hidden bg-bg-2">
                <Image src={f.photo} alt={`${f.name}, ${f.title} of ${site.name}`} fill priority sizes="(min-width: 1024px) 384px, 90vw" className="object-cover object-[45%_20%]" />
              </div>
              <div className="absolute -bottom-5 left-6 right-6 card !bg-bg/90 backdrop-blur px-5 py-4">
                <p className="font-semibold">{f.name}</p>
                <p className="text-[14px] text-muted">{f.title} · {site.name}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section border-t border-line">
          <div className="wrap grid lg:grid-cols-[1fr_1.8fr] gap-12">
            <div>
              <p className="eyebrow">Biography</p>
              <h2 className="h-section mt-4">Who is <span className="serif">{f.name}?</span></h2>
            </div>
            <div className="space-y-6 text-[18px] md:text-[20px] leading-relaxed">
              {f.bio.map((p, i) => <p key={i} className={i ? "text-muted" : ""}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="section border-t border-line">
          <div className="wrap">
            <p className="eyebrow">Ventures</p>
            <h2 className="h-section mt-4 max-w-2xl">Companies founded by <span className="serif">{f.name}.</span></h2>
            <div className="mt-12 grid md:grid-cols-3 gap-4">
              {f.ventures.map((v) => (
                <a key={v.name} href={v.url} {...(v.url.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className="card group p-7 md:p-8 flex flex-col min-h-[220px]">
                  <p className="font-mono text-[12px] text-accent-text">{v.role}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{v.name}</h3>
                  <p className="mt-2 text-muted text-[15px]">{v.desc}</p>
                  <p className="mt-auto pt-6 text-[14px] text-muted group-hover:text-fg">Visit <span aria-hidden="true">→</span></p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section border-t border-line">
          <div className="wrap">
            <p className="eyebrow">Selected client work</p>
            <h2 className="h-section mt-4 max-w-3xl">Projects delivered under <span className="serif">{f.name}&apos;s leadership.</span></h2>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {clientWork.map((c) => (
                <li key={c.name}>
                  <a href={c.url} target="_blank" rel="noopener" className="group grid md:grid-cols-[1fr_1.6fr_auto] gap-2 md:gap-8 py-5 items-baseline">
                    <span className="text-lg font-semibold">{c.name}</span>
                    <span className="text-muted text-[15px]">{c.type} · {c.desc}</span>
                    <span className="text-accent-text text-[14px] group-hover:translate-x-1 transition-transform">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section border-t border-line">
          <div className="wrap grid md:grid-cols-3 gap-4">
            {[
              [`${site.teamSize}`, "team members at Rawaan AI"],
              ["3", "companies founded"],
              ["5", "markets served: Pakistan, UAE, Saudi Arabia, UK, US"],
            ].map(([n, t]) => (
              <div key={t} className="card p-7 md:p-8">
                <p className="text-[clamp(3rem,5vw,4rem)] font-semibold tracking-[-0.045em] leading-none">{n}</p>
                <p className="mt-3 text-muted">{t}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section border-t border-line relative overflow-hidden">
          <div className="absolute inset-0 hero-glow opacity-70" aria-hidden="true" />
          <div className="wrap relative max-w-3xl text-center">
            <p className="eyebrow">Contact</p>
            <h2 className="h-section mt-4">Work with <span className="serif">{f.name}.</span></h2>
            <p className="mt-5 text-lg text-muted">For partnerships, projects and media enquiries.</p>
            <div className="mt-9 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
              <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-primary"><WhatsAppIcon /> WhatsApp {site.phone}</a>
              <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
              <a href={`mailto:${site.email}`} className="btn btn-ghost">{site.email}</a>
            </div>
          </div>
        </section>
      </main>
      <WhatsAppFab />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
