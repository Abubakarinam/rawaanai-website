import AgentChat from "./AgentChat";

export default function HeroAgent() {
  return (
    <div id="demo" className="relative scroll-mt-24">
      <div className="absolute -inset-px rounded-[28px] bg-gradient-to-b from-white/15 to-transparent opacity-60 pointer-events-none" aria-hidden="true" />
      <div className="relative rounded-[28px] border border-line bg-bg-2/80 backdrop-blur-xl shadow-[0_40px_120px_-40px_rgba(0,0,0,.7)] overflow-hidden">
        <AgentChat tabs variant="hero" height={330} autoplay="I have a toothache" />
      </div>
      <p className="mt-3 text-center font-mono text-[11px] text-faint">Live AI agent · pick a business, then talk to it like a customer</p>
    </div>
  );
}
