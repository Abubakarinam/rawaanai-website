# Rawaan AI website

Marketing site for Rawaan AI: AI agents, automation and websites for local businesses.

- Next.js 15 (App Router) + Tailwind CSS v4 + Framer Motion
- Hosted on Netlify (auto-deploys from `main`), live at https://rawaanai.netlify.app
- All editable content lives in `lib/site.ts` (contact, packages, projects, FAQ) and `lib/services.ts` (9 services)
- Contact form uses Netlify Forms (form name `contact`)
- Demo agents work without any key. Add `ANTHROPIC_API_KEY` in Netlify → Environment variables to switch the chat demos to real AI replies.
