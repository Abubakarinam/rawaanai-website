import { clientWork } from "@/lib/site";

const shot = (u: string) => `https://s0.wp.com/mshots/v1/${encodeURIComponent(u)}?w=1200&h=750`;

export default function ClientWork() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {clientWork.map((c) => (
        <a key={c.name} href={c.url} target="_blank" rel="noopener" className="card group overflow-hidden flex flex-col">
          <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-gradient-to-br from-accent/20 via-bg-2 to-bg-2">
            <span className="absolute inset-0 grid place-items-center px-6 text-center text-xl font-semibold tracking-tight text-muted">{c.name}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot(c.url)} alt={`${c.name} ${c.type.toLowerCase()} by Rawaan AI`} loading="lazy" decoding="async"
              className="relative h-full w-full object-cover object-top text-[0px] text-transparent transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
          <div className="p-5 md:p-6 flex-1 flex flex-col">
            <p className="font-mono text-[11px] uppercase tracking-wider text-faint">{c.type} · {c.country}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{c.name}</h3>
            <p className="mt-2 text-[15px] text-muted">{c.desc}</p>
            <p className="mt-auto pt-5 text-[14px] text-accent-text">Visit live site <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">↗</span></p>
          </div>
        </a>
      ))}
    </div>
  );
}
