import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { work, site } from "@/lib/site";
import { Nav, WhatsAppFab } from "@/components/client";
import { DemoFor } from "@/components/demos";

export const generateStaticParams = () => work.map((w) => ({ slug: w.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  return w ? { title: `${w.label} (demo project) | ${site.name}`, description: w.built } : {};
}

export default async function Case({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  if (!w) notFound();
  return (
    <>
      <Nav name={site.name} />
      <main className="wrap pt-32 pb-24 max-w-5xl">
        <Link href="/#work" className="text-[14px] text-muted hover:text-fg">← All projects</Link>
        <p className="eyebrow mt-10">Demo project · {w.tag}</p>
        <h1 className="h-section mt-4">{w.icon} {w.label}</h1>
        <p className="mt-3 text-muted">Built for: {w.title} (demo business) · <span className="text-accent-text">💡 {w.hint}</span></p>
        <div className="mt-10"><DemoFor kind={w.kind} /></div>
        <dl className="mt-12 grid gap-8">
          {[["The problem", w.problem], ["What we built", w.built], ["Projected impact", w.impact], ["Stack", w.stack.join(" · ")]].map(([t, d]) => (
            <div key={t} className="border-t border-line pt-6"><dt className="eyebrow">{t}</dt><dd className="mt-2 text-xl">{d}</dd></div>
          ))}
        </dl>
        <div className="card mt-14 p-8">
          <p className="text-lg">Want one like this for your business?</p>
          <p className="mt-1 text-muted">Fixed price, quoted within 24 hours. Live in about 14 days.</p>
          <Link href="/#book" className="btn btn-primary mt-6">Book a free strategy call</Link>
        </div>
      </main>
      <WhatsAppFab />
    </>
  );
}
