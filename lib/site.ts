// Everything you'll want to swap lives here.
const waText = (t: string) => `https://wa.me/923424100307?text=${encodeURIComponent(t)}`;

export const site = {
  name: "Rawaan AI",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rawaanai.netlify.app",
  email: "abubakkarinam01@gmail.com",
  phone: "+92 342 4100307",
  phoneHref: "tel:+923424100307",
  whatsapp: waText("Hi Rawaan AI! I saw your website and I'd like to know more about an AI agent / website for my business."),
  whatsappAudit: waText("Hi! I'd like a free AI audit for my business. My website / WhatsApp is: "),
  calendly: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "", // e.g. https://calendly.com/you/20min
  description:
    "AI agents, automation and fast websites for clinics, real estate and service businesses. Every enquiry answered in 30 seconds, followed up and booked. Fixed price, live in 14 days.",
  socials: { linkedin: "#" },
  teamSize: 6,
  founder: {
    name: "Abubakar Khan",
    initials: "AK",
    photo: "/abubakar-khan.jpg",
    slug: "/abubakar-khan",
    title: "Founder & CEO",
    location: "Pakistan",
    headline: "Entrepreneur and founder building AI-first companies across Pakistan and the Gulf.",
    bio: [
      "Abubakar Khan is a Pakistani entrepreneur and the Founder & CEO of Rawaan AI, an AI agency that helps businesses automate customer conversations, sales and operations with AI agents, automation and high-performance websites.",
      "Alongside Rawaan AI, he is the founder of Rawaan Leather and Rawaan Store, building consumer brands and digital commerce under the Rawaan name.",
      "Abubakar works with international clients, including companies in Saudi Arabia such as Prime Horizon Co. and Accura FinTech Solutions, and leads a team of six across strategy, design, engineering and delivery. His focus is practical technology that produces measurable results: faster response times, more qualified leads and businesses that run smoothly at scale.",
    ],
    ventures: [
      { name: "Rawaan AI", role: "Founder & CEO", desc: "AI agents, automation and websites for growing businesses.", url: "/" },
      { name: "Rawaan Leather", role: "Founder", desc: "A leather goods brand.", url: "https://rawaanleather.netlify.app" },
      { name: "Rawaan Store", role: "Founder", desc: "An online store and digital commerce brand.", url: "https://rawaanstore.netlify.app" },
    ],
    sameAs: [] as string[], // TODO: LinkedIn, GitHub, Instagram, Upwork profile URLs
  },
};

export const services = [
  {
    id: "site",
    name: "Launch Site",
    for: "For businesses whose website looks dated or doesn't bring in enquiries.",
    price: "Fixed price",
    timeline: "10–14 days",
    items: ["Custom design, no templates", "Loads in under 2 seconds on mobile", "Booking, WhatsApp and lead capture built in", "SEO setup and Google Business sync"],
  },
  {
    id: "agent",
    name: "AI Agent",
    for: "For businesses losing leads to slow replies and missed calls.",
    price: "Fixed price",
    timeline: "14 days",
    featured: true,
    items: ["Chat, WhatsApp or voice agent", "Trained on your services and prices", "Books straight into your calendar", "Hands hot leads to you with a summary"],
  },
  {
    id: "growth",
    name: "Growth Partner",
    for: "For businesses that want it running and improving every month.",
    price: "Monthly plan",
    timeline: "Monthly, cancel anytime",
    items: ["Monthly conversion improvements", "New agent skills as you grow", "Lead and booking report", "Priority WhatsApp support"],
  },
];

export type WorkKind = "chat" | "qualify" | "quote" | "voice";
export const work: {
  slug: string; tag: string; label: string; icon: string; title: string; problem: string; built: string;
  stack: string[]; impact: string; hint: string; kind: WorkKind;
}[] = [
  {
    slug: "clinic-booking-agent",
    tag: "Website + AI agent",
    label: "Dental clinic website + AI booking",
    icon: "🦷",
    title: "Brightsmile Dental",
    problem: "The front desk misses calls during appointments and after 6pm.",
    built: "A fast clinic site with a chat agent that answers treatment questions, quotes prices and books open slots.",
    stack: ["Next.js", "Claude", "Cal.com"],
    impact: "Every enquiry answered, day or night",
    hint: "Ask about prices, pain or booking a checkup.",
    kind: "chat",
  },
  {
    slug: "real-estate-qualifier",
    tag: "WhatsApp AI agent",
    label: "Real estate WhatsApp agent",
    icon: "🏠",
    title: "Harbor & Key Realty",
    problem: "Agents spend hours chasing portal leads who aren't ready to buy.",
    built: "A WhatsApp agent that asks budget, area and timeline, scores the lead and pushes hot buyers into the CRM.",
    stack: ["WhatsApp API", "Claude", "HubSpot"],
    impact: "Agents only talk to qualified buyers",
    hint: "Tell it you want to buy, then answer its questions.",
    kind: "qualify",
  },
  {
    slug: "hvac-instant-quote",
    tag: "Website",
    label: "AC repair instant-quote website",
    icon: "❄️",
    title: "Coolline AC Repair",
    problem: "Customers want a price before they call, so they bounce to competitors.",
    built: "A site where you describe the problem and get a price range and a booking in under a minute.",
    stack: ["Next.js", "Claude", "Stripe"],
    impact: "More quote requests turned into booked jobs",
    hint: "Pick a problem and get a price in 3 taps.",
    kind: "quote",
  },
  {
    slug: "missed-call-receptionist",
    tag: "Voice agent",
    label: "AI phone receptionist",
    icon: "📞",
    title: "Northside Physio",
    problem: "Most calls to small businesses go unanswered when the team is busy.",
    built: "A voice agent that picks up, answers questions, books the appointment and texts a confirmation.",
    stack: ["Twilio", "Claude", "Cal.com"],
    impact: "No call goes to voicemail",
    hint: "Press play and listen to a real-style call.",
    kind: "voice",
  },
];

export const faqs = [
  {
    q: "How much does it cost?",
    a: "Every project gets a fixed price based on what your business needs, and you get it within 24 hours of our call. The price you agree to is the price you pay, with no hourly billing.",
  },
  { q: "How long does it take?", a: "Most projects go live in 14 days. You see a working preview every week, so nothing is a surprise." },
  { q: "Who owns the website, the agent and the data?", a: "You do. The code, the content, the accounts and every lead are yours from day one. No lock-in." },
  {
    q: "What if the AI says something wrong?",
    a: "The agent only answers from information you approve: your services, prices and policies. Anything outside that, like medical advice or a custom quote, gets handed to a human. You can read every conversation.",
  },
  {
    q: "Does it work with WhatsApp and the tools I already use?",
    a: "Usually, yes. We connect to WhatsApp Business, common calendars (Google, Outlook, Calendly, Cal.com), CRMs (HubSpot, GoHighLevel, Zoho), SMS and email.",
  },
  { q: "Can the agent speak Urdu or Arabic?", a: "Yes. Agents can reply in English, Urdu, Roman Urdu, Arabic and more, and switch to the language the customer writes in." },
  { q: "What happens after launch?", a: "You get 30 days of free support and fixes. After that you can run it yourself or join the Growth Partner plan." },
  { q: "Do I need to be technical?", a: "No. If you can use WhatsApp, you can run this. We set everything up and show you how it works in a short call." },
];

export const clientWork = [
  { name: "Prime Horizon Co.", country: "Saudi Arabia", type: "Corporate website", url: "https://primehorizon.com.sa",
    desc: "Corporate website for a Saudi outsourcing company supplying courier fleets, delivery riders, line-haul trucking, manpower and IT services to logistics platforms." },
  { name: "Accura FinTech Solutions", country: "Saudi Arabia · Pakistan", type: "Bilingual corporate website", url: "https://accuragcc.com",
    desc: "Arabic and English website for an Odoo ERP, digital transformation and finance advisory firm with offices in Riyadh, Jeddah and Lahore." },
  { name: "PIL Logistics", country: "Logistics", type: "Company website", url: "https://pil-website-3-pages.netlify.app",
    desc: "A clean, fast company website for a logistics business, built to present services and win enquiries." },
  { name: "Fleet Management System", country: "Delivery companies", type: "Web application", url: "https://fleet-system-full.netlify.app",
    desc: "Fleet operations platform for delivery companies: vehicles, riders, photo checks, workshop, documents, fines and running costs in one place." },
  { name: "OCC Member System", country: "Community organisation", type: "Membership & payments", url: "https://occ-member-system.netlify.app",
    desc: "Member and payment management system for the Overseas Chitrali's Community, tracking members, contributions and records." },
  { name: "Rimal Riders ERP", country: "Saudi Arabia", type: "ERP system", url: "https://rimal-riders-demo.netlify.app",
    desc: "Bilingual (Arabic and English) ERP for driver and rider operations, with secure sign-in for staff and management." },
];
