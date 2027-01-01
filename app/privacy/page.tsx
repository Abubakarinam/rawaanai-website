import { site } from "@/lib/site";
export const metadata = { title: `Privacy | ${site.name}` };
export default function Privacy() {
  return (
    <main className="wrap max-w-2xl py-32 space-y-5 text-muted">
      <h1 className="h-section text-fg">Privacy</h1>
      <p>We only collect what you send us through the contact form (name, WhatsApp number, email, website) and the messages you type into the demo agent. Form details are used to reply to you. Demo messages are not stored after your session.</p>
      <p>We use privacy-friendly, cookie-free analytics to count page visits and button clicks. We never sell your data.</p>
      <p>Questions or deletion requests: message us on <a className="underline" href={site.whatsapp}>WhatsApp</a> or call <a className="underline" href={site.phoneHref}>{site.phone}</a>.</p>
    </main>
  );
}
