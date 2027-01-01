export type Industry = "clinic" | "realestate" | "home";
export type Msg = { role: "user" | "assistant"; content: string };
export type Card =
  | { type: "slots"; slots: string[] }
  | { type: "booked"; slot: string; business: string }
  | { type: "lead"; score: number; fields: [string, string][] }
  | { type: "quote"; title: string; range: string; note: string };
export type AgentReply = { reply: string; chips: string[]; steps?: string[]; card?: Card; booked?: string };

type Cfg = {
  label: string; business: string; agent: string; role: string; staff: string; greeting: string;
  chips: string[]; slots: [string, string]; hours: string; where: string; system: string;
};

export const industries: Record<Industry, Cfg> = {
  clinic: {
    label: "Dental clinic", business: "Brightsmile Dental", agent: "Aria", role: "AI receptionist", staff: "Dr. Patel",
    greeting: "Hi, I'm Aria, Brightsmile Dental's AI receptionist. I can answer questions, check prices or book you in right now. How can I help?",
    chips: ["I have a toothache", "How much is whitening?", "Book a checkup"],
    slots: ["Tomorrow 10:30am", "Thursday 4:15pm"],
    hours: "Mon–Sat, 9am to 8pm", where: "Plot 12, Main Boulevard (free parking at the back)",
    system: "You are Aria, the AI receptionist for Brightsmile Dental (a demo clinic). Prices: checkup and clean $120, whitening $350, emergency visit $95, braces consultation free. Hours Mon–Sat 9am–8pm. Never give medical advice; for pain, recommend the earliest emergency slot. Open slots: Tomorrow 10:30am, Thursday 4:15pm.",
  },
  realestate: {
    label: "Real estate", business: "Harbor & Key Realty", agent: "Max", role: "AI sales agent", staff: "Sara (senior agent)",
    greeting: "Hi, I'm Max from Harbor & Key Realty. Are you looking to buy, sell or rent? I'll match you with the right agent in under a minute.",
    chips: ["Looking to buy", "What's my home worth?", "Renting in the city"],
    slots: ["Saturday 11:00am viewing", "Today 6:00pm call"],
    hours: "7 days, 9am to 9pm", where: "Office 4, Marina Heights",
    system: "You are Max, the lead agent for Harbor & Key Realty (a demo agency). Qualify the lead by asking budget, area and timeline, one question at a time. Then offer: Saturday 11:00am viewing or Today 6:00pm call with Sara, a senior agent.",
  },
  home: {
    label: "Home services", business: "Coolline AC Repair", agent: "Leo", role: "AI booking agent", staff: "a certified technician",
    greeting: "Hi, I'm Leo from Coolline AC Repair. Tell me what's going on and I'll give you a price range and the next free slot.",
    chips: ["My AC stopped cooling", "Annual service price?", "Water heater leaking"],
    slots: ["Today 3–5pm", "Tomorrow 8–10am"],
    hours: "7 days, 8am to 10pm", where: "We come to you anywhere in the city",
    system: "You are Leo, the booking agent for Coolline AC Repair (a demo company). Price ranges: diagnostic visit $89 (waived if repaired), AC repair $150–$450, annual service $129, water heater repair $200–$600. Give a range, then offer: Today 3–5pm or Tomorrow 8–10am.",
  },
};

export const SHARED_RULES =
  "Reply in at most 2 short sentences (under 45 words), warm and plain, in the customer's language. Move toward a booking. When the customer picks a time, confirm it and end your reply with a new line: BOOKED: <the slot>. Stay on topic; if asked about something else, say you're a demo agent built by Rawaan AI.";

const has = (t: string, re: RegExp) => re.test(t);

/** Scripted engine so every demo works with no API key. */
export function scripted(industry: Industry, history: Msg[]): AgentReply {
  const cfg = industries[industry];
  const [a, b] = cfg.slots;
  const users = history.filter((m) => m.role === "user");
  const last = (users.at(-1)?.content ?? "").toLowerCase().trim();
  const lastBot = (history.filter((m) => m.role === "assistant").at(-1)?.content ?? "").toLowerCase();
  const offer: Card = { type: "slots", slots: [a, b] };
  const booked = history.some((m) => m.role === "assistant" && m.content.startsWith("You're booked"));

  // 1. Booking
  const pick = [a, b].find((s) => last === s.toLowerCase() || last.includes(s.toLowerCase().split(" ")[0]));
  const offered = lastBot.includes(a.toLowerCase());
  if (!booked && (pick || (offered && /\b(yes|yeah|yep|sure|ok|okay|first|book it|that one|haan|ji)\b/.test(last)))) {
    const slot = pick ?? a;
    return {
      reply: `You're booked for ${slot} with ${cfg.staff}. I've sent a confirmation by SMS and added you to the calendar.`,
      chips: ["What else can you do?"],
      steps: ["Checking the calendar", "Reserving the slot", "Sending SMS confirmation"],
      card: { type: "booked", slot, business: cfg.business },
      booked: slot,
    };
  }
  if (booked && /else|what can|more/.test(last))
    return { reply: `I also answer questions 24/7, follow up with people who don't book, and send reminders so fewer people miss appointments. Rawaan AI can build me for your business.`, chips: [] };

  // 2. General intents
  if (has(last, /\b(salam|assalam|aoa)\b/)) return { reply: `Wa alaikum assalam! Welcome to ${cfg.business}. How can I help you today?`, chips: cfg.chips };
  if (has(last, /^(hi|hello|hey|hiya)\b/)) return { reply: `Hello! Welcome to ${cfg.business}. What can I help you with?`, chips: cfg.chips };
  if (has(last, /\b(bot|robot|human|real person|are you ai)\b/)) return { reply: `I'm an AI assistant, and I can hand you to ${cfg.staff} any time. Want me to arrange a callback?`, chips: ["Yes, call me back", ...cfg.chips.slice(0, 1)] };
  if (has(last, /call me|callback|call back/)) return { reply: `Done. ${cfg.staff} will call you within 15 minutes during opening hours.`, chips: [], steps: ["Creating callback task", "Notifying the team on WhatsApp"] };
  if (has(last, /cancel|reschedul/)) return { reply: `No problem, I can move it for you. Which of these works better?`, chips: [a, b], card: offer };
  if (has(last, /hour|open|timing|close/)) return { reply: `We're open ${cfg.hours}. Shall I book you a time?`, chips: [a, b], card: offer };
  if (has(last, /where|location|address|parking/)) return { reply: `We're at ${cfg.where}. Would you like to book a visit?`, chips: [a, b], card: offer };
  if (has(last, /thank|shukriya|great|perfect/)) return { reply: `You're welcome! Anything else I can help with?`, chips: cfg.chips };

  // 3. Industry flows
  if (industry === "clinic") {
    let ans = "";
    if (has(last, /tooth|pain|hurt|ache|emergency|swell|bleed/)) ans = "I'm sorry you're in pain. An emergency visit is $95, and the dentist can see you soon.";
    else if (has(last, /whiten/)) ans = "Whitening is $350 and takes about an hour, with no recovery time.";
    else if (has(last, /brace|align|invisalign/)) ans = "Braces and aligner consultations are free, and the dentist will show you options and prices.";
    else if (has(last, /check|clean|book|appoint/)) ans = "A checkup and clean is $120 and takes about 45 minutes.";
    else if (has(last, /price|cost|much|fee|rate/)) ans = "A checkup and clean is $120, whitening is $350 and emergency visits are $95.";
    if (ans) return { reply: `${ans} Would ${a} or ${b} suit you?`, chips: [a, b], card: offer, steps: ["Checking price list", "Checking open slots"] };
    return { reply: `Good question. I'll pass that to ${cfg.staff}'s team so they can give you an exact answer. Meanwhile, want me to book a quick checkup?`, chips: [a, b], card: offer, steps: ["Flagging for staff review"] };
  }

  if (industry === "realestate") {
    if (lastBot.includes("which area")) {
      const score = has(last, /week|month|soon|asap|now/) ? 92 : 84;
      return {
        reply: `Great match. I've shared your details with Sara, our senior agent for that area. Would you like a viewing or a call first?`,
        chips: [a, b],
        steps: ["Scoring lead", "Saving to CRM", "Alerting Sara on WhatsApp"],
        card: { type: "lead", score, fields: [["Intent", "Buy"], ["Budget", users.at(-2)?.content ?? "Shared"], ["Area", users.at(-1)?.content ?? "Shared"], ["Status", score > 90 ? "Hot 🔥" : "Warm"]] },
      };
    }
    if (lastBot.includes("budget range")) return { reply: "Perfect. Which area are you most interested in?", chips: ["Downtown", "Marina", "Anywhere quiet"] };
    if (has(last, /worth|sell|valu/)) return { reply: "I can arrange a free valuation with a local agent. What's your budget range if you're also buying, or the property size?", chips: ["3-bed, around $500k", "Not buying, just selling"] };
    if (has(last, /rent|lease/)) return { reply: "Lovely. What's your budget range per month, and how many bedrooms?", chips: ["$1,500–2,000, 2 bed", "Under $1,200, studio"] };
    return { reply: "Great, let's find you the right place. What's your budget range?", chips: ["$400–600k", "Under $350k", "$1M+"] };
  }

  // home services
  let quote: Card | undefined;
  if (has(last, /\bac\b|air|cool|stopped|warm|hot|compressor/)) quote = { type: "quote", title: "AC not cooling", range: "$150–$450", note: "Usually a capacitor or gas top-up. $89 diagnostic waived if we fix it." };
  else if (has(last, /service|annual|maint|clean/)) quote = { type: "quote", title: "Annual AC service", range: "$129", note: "Full check, filter clean and gas pressure test." };
  else if (has(last, /water|leak|heater|geyser/)) quote = { type: "quote", title: "Water heater repair", range: "$200–$600", note: "Turn off the supply valve if it's leaking fast." };
  if (quote) return { reply: `Here's your estimate. Would ${a} or ${b} work for a technician visit?`, chips: [a, b], card: quote, steps: ["Matching the problem", "Calculating price range", "Checking technician availability"] };
  return { reply: `Got it. A diagnostic visit is $89, and you'll get an exact price before any work starts. Would ${a} or ${b} work?`, chips: [a, b], card: offer };
}
