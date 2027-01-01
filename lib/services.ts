export type Service = {
  slug: string; icon: string; name: string; short: string; bullets: string[]; intro: string;
  includes: string[]; steps: string[]; uses: string[]; faqs: { q: string; a: string }[];
};

export const catalogue: Service[] = [
  {
    slug: "ai-lead-generation", icon: "🎯", name: "AI Lead Generation",
    short: "Find and warm up the right prospects automatically, so your pipeline never runs dry.",
    bullets: ["Targeted prospect lists", "Personalised outreach at scale", "Replies routed to you"],
    intro: "We set up a system that finds businesses or people who match your ideal customer, writes a personal first message for each one, and follows up until they reply. You only step in when someone is interested.",
    includes: ["Ideal-customer profile and list building", "AI-written personalised messages", "Email, LinkedIn or WhatsApp sequences", "Automatic follow-ups and reply detection", "Interested leads sent to your CRM or WhatsApp"],
    steps: ["We define who your best customers are", "We build the lists and write the sequences", "Leads come in; you take the calls"],
    uses: ["A real estate agency reaching landlords in new areas", "A clinic contacting companies for staff health plans", "A B2B service booking discovery calls"],
    faqs: [{ q: "Will the messages sound like a robot?", a: "No. Each message references something specific about the prospect, and you approve the templates before anything is sent." }, { q: "Is it safe for my email domain?", a: "Yes. We send from warmed-up secondary domains with sensible daily limits." }],
  },
  {
    slug: "ai-sales-automation", icon: "⚡", name: "AI Sales Automation",
    short: "Reply to every enquiry in seconds, qualify it and book the meeting while the lead is still keen.",
    bullets: ["Instant replies, 24/7", "Lead scoring and qualification", "Calendar booking built in"],
    intro: "Most sales are lost because nobody replied fast enough. We connect your forms, ads, portals and WhatsApp to an agent that answers instantly, asks the right questions and books qualified buyers straight into your calendar.",
    includes: ["Instant response to every new lead", "Qualifying questions tailored to your sales process", "Lead score and summary for your team", "Calendar booking and reminders", "CRM updates with no manual entry"],
    steps: ["We map your sales steps and questions", "We build and connect the agent", "Every lead gets answered and scored"],
    uses: ["Property portal leads qualified on WhatsApp", "Facebook ad leads booked for consultations", "Website forms followed up in 30 seconds"],
    faqs: [{ q: "What if a lead wants to talk to a person?", a: "The agent hands over straight away with a short summary, so your team doesn't ask the same questions again." }, { q: "Which CRMs do you support?", a: "HubSpot, GoHighLevel, Zoho, Pipedrive, Google Sheets and most tools with an API." }],
  },
  {
    slug: "ai-customer-support", icon: "💬", name: "AI Customer Support",
    short: "Answer common questions instantly on your website, WhatsApp and Instagram, day and night.",
    bullets: ["Trained on your own info", "Works across channels", "Smart hand-off to staff"],
    intro: "Your team answers the same questions every day: prices, timings, location, availability. An AI support agent handles those instantly and accurately, and passes anything tricky to a human with the full conversation.",
    includes: ["Agent trained on your services, prices and policies", "Website chat, WhatsApp, Instagram and Facebook", "Human hand-off with conversation history", "Replies in English, Urdu or Arabic", "Weekly report of top questions"],
    steps: ["We collect your FAQs, prices and policies", "We train and test the agent with you", "It goes live and we tune it weekly"],
    uses: ["A clinic answering treatment and price questions", "A restaurant handling bookings and menu questions", "An online store tracking orders"],
    faqs: [{ q: "Can it make things up?", a: "It only answers from information you approve. If it doesn't know, it says so and passes the chat to your team." }, { q: "Can I read the conversations?", a: "Yes, every conversation is saved and searchable." }],
  },
  {
    slug: "ai-marketing-automation", icon: "📣", name: "AI Marketing Automation",
    short: "Turn one idea into weeks of posts, emails and follow-ups that keep customers coming back.",
    bullets: ["Content drafted for you", "Automated campaigns", "Review and re-booking reminders"],
    intro: "We set up workflows that draft your social posts and emails in your voice, send the right message at the right time, and bring past customers back with reminders and offers.",
    includes: ["Content calendar drafted by AI, approved by you", "Email and WhatsApp broadcast campaigns", "Automatic Google review requests", "Win-back and re-booking reminders", "Simple monthly performance report"],
    steps: ["We learn your brand voice and offers", "We build the campaigns and triggers", "They run on autopilot; you approve"],
    uses: ["A salon sending re-booking reminders after 6 weeks", "A dentist asking happy patients for reviews", "A gym sending seasonal offers"],
    faqs: [{ q: "Do I lose control of what's posted?", a: "No. You approve content before it goes out, or set rules for what can go automatically." }, { q: "Is WhatsApp broadcasting allowed?", a: "Yes, through the official WhatsApp Business API with opt-in customers." }],
  },
  {
    slug: "business-process-automation", icon: "⚙️", name: "Business Process Automation",
    short: "Remove the copy-paste work between your apps so your team can focus on customers.",
    bullets: ["Connect your tools", "Automatic data entry", "Fewer mistakes, less admin"],
    intro: "Invoices, reports, data entry, moving information between spreadsheets and apps: we automate the repetitive tasks that eat your team's day, using tools like Make, n8n, Zapier and custom code.",
    includes: ["Audit of your repetitive tasks", "Automated workflows between your apps", "Document and invoice processing with AI", "Automatic reports to email or WhatsApp", "Documentation so your team understands it"],
    steps: ["We find the tasks costing the most hours", "We build and test the workflows", "Your team gets the hours back"],
    uses: ["Orders copied into accounting automatically", "Daily sales report sent to the owner on WhatsApp", "Supplier invoices read and logged by AI"],
    faqs: [{ q: "What tools do you use?", a: "Make, n8n, Zapier and custom code, depending on what's cheapest and most reliable for you." }, { q: "What if a workflow breaks?", a: "You get alerts, and fixes are covered during support or your monthly plan." }],
  },
  {
    slug: "local-business-growth", icon: "📍", name: "Local Business Growth",
    short: "Show up on Google Maps, collect reviews and turn local searches into bookings.",
    bullets: ["Google Business optimisation", "Review generation", "Fast local landing pages"],
    intro: "For clinics, salons, restaurants and service businesses, most customers come from Google and Maps. We improve how you appear, help you collect more 5-star reviews and make sure visitors can book in one tap.",
    includes: ["Google Business Profile optimisation", "Automated review requests and replies", "Local SEO landing pages", "Click-to-WhatsApp and call tracking", "Competitor comparison report"],
    steps: ["We check how you rank against local competitors", "We fix your profile, pages and reviews", "More local searches turn into calls"],
    uses: ["A dental clinic ranking higher in its city", "A restaurant increasing table bookings", "A repair company getting more calls from Maps"],
    faqs: [{ q: "Can you guarantee the #1 spot?", a: "Nobody honest can. We focus on the things Google rewards: a complete profile, steady reviews and a fast site." }, { q: "How soon will I see results?", a: "Usually within 4 to 8 weeks for reviews and Maps visibility." }],
  },
  {
    slug: "whatsapp-chatbot-automation", icon: "🟢", name: "WhatsApp Chatbot Automation",
    short: "An official WhatsApp agent that answers, books and sells where your customers already are.",
    bullets: ["Official WhatsApp Business API", "Bookings and orders in chat", "Urdu, English and Arabic"],
    intro: "In Pakistan and the Gulf, customers would rather WhatsApp than fill in a form. We build an AI agent on the official WhatsApp Business API that answers questions, takes bookings and orders, and alerts your staff when needed.",
    includes: ["WhatsApp Business API setup and verification", "AI agent trained on your business", "Bookings, orders and payments links in chat", "Team inbox for hand-off", "Broadcasts to opted-in customers"],
    steps: ["We set up and verify your WhatsApp number", "We build and train the agent", "Customers get instant replies on WhatsApp"],
    uses: ["A clinic booking appointments on WhatsApp", "A real estate team qualifying buyers", "A shop taking orders and sending payment links"],
    faqs: [{ q: "Can I keep using my current number?", a: "Usually yes. We can move your number to the API, or use a new one if you prefer." }, { q: "Will my number get banned?", a: "No. We use the official API and follow WhatsApp's rules." }],
  },
  {
    slug: "ai-consulting-strategy", icon: "🧭", name: "AI Consulting & Strategy",
    short: "A clear, practical plan for where AI will actually save you time and money.",
    bullets: ["Plain-language audit", "Prioritised roadmap", "Tool and cost advice"],
    intro: "Not sure where to start with AI? We review how your business runs, find the handful of places where AI pays for itself fastest, and give you a clear roadmap with costs, whether or not you build it with us.",
    includes: ["Workshop with you and your team", "Process and tool audit", "Prioritised AI roadmap with costs", "Vendor and tool recommendations", "Staff training session"],
    steps: ["We interview your team and review processes", "We rank opportunities by payback", "You get a roadmap you can act on"],
    uses: ["A clinic group deciding where to use AI first", "A property firm choosing a CRM and automation stack", "An owner training staff to use AI tools"],
    faqs: [{ q: "Do I have to build with you afterwards?", a: "No. The roadmap is yours to use with any team." }, { q: "How long does it take?", a: "Usually one to two weeks depending on the size of your business." }],
  },
  {
    slug: "custom-chatbot-development", icon: "🤖", name: "Custom Chatbot Development",
    short: "A custom AI assistant built around your data, systems and brand, not a generic template.",
    bullets: ["Trained on your documents", "Connected to your systems", "Your brand and tone"],
    intro: "When an off-the-shelf bot isn't enough, we build a custom AI assistant that reads your documents, connects to your systems and takes real actions, from checking stock to creating bookings.",
    includes: ["Knowledge base from your documents and website", "Integrations with your booking, CRM or database", "Custom actions (book, quote, check status)", "Branded chat widget or app", "Analytics and conversation review"],
    steps: ["We scope what the assistant must know and do", "We build, connect and test it", "It launches with monitoring and tuning"],
    uses: ["An internal assistant that answers staff HR questions", "A school chatbot for admissions", "A distributor bot that checks stock and prices"],
    faqs: [{ q: "Which AI models do you use?", a: "We pick the right model for the job, usually Claude or similar, balancing quality and cost." }, { q: "Is my data safe?", a: "Yes. Your data is only used to answer your customers and is never used to train public models." }],
  },
];

export const industriesServed = [
  ["🦷", "Clinics & dentists"], ["🏠", "Real estate"], ["🔧", "Home services"], ["💇", "Salons & spas"],
  ["🍽️", "Restaurants"], ["🛍️", "E-commerce"], ["🎓", "Education"], ["🏋️", "Gyms & fitness"],
] as const;

export const integrations = [
  "WhatsApp", "Google Calendar", "Calendly", "Cal.com", "HubSpot", "GoHighLevel", "Zoho", "Google Sheets", "Gmail",
  "Outlook", "Instagram", "Facebook", "Twilio", "Stripe", "Shopify", "Make", "n8n", "Zapier",
];
