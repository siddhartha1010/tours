import type { Metadata } from "next";
import { site, tours } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us – Book Your Tour Package",
  description: "Contact New Era Travels and Tours to book a tour package or get a free customised travel quote.",
  alternates: { canonical: "/contact" },
};

export default async function Contact({ searchParams }: { searchParams: Promise<{ tour?: string }> }) {
  const { tour } = await searchParams;
  return (
    <>
      <div className="page-hero"><div className="container"><h1>Plan Your Trip</h1><p>Get a free, no-obligation quote</p></div></div>
      <section><div className="container two-col" style={{ alignItems: "start" }}>
        {/* TODO: connect to an email service or API route */}
        <form action={`mailto:${site.email}`} method="post" encType="text/plain">
          <input name="name" placeholder="Your Name" required />
          <input name="email" type="email" placeholder="Email Address" required />
          <input name="phone" type="tel" placeholder="Phone Number" />
          <select name="tour" defaultValue={tour ?? ""}>
            <option value="">Select a tour (optional)</option>
            {tours.map((t) => <option key={t.slug} value={t.slug}>{t.title}</option>)}
          </select>
          <textarea name="message" rows={5} placeholder="Tell us about your dream trip…" />
          <button className="btn btn-primary" type="submit">Send Enquiry</button>
        </form>
        <ul className="info-list">
          <li>📍 <strong>Office:</strong> {site.address}</li>
          <li>📞 <strong>Phone:</strong> <a href={`tel:${site.phone}`}>{site.phone}</a></li>
          <li>✉️ <strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li>🕘 <strong>Hours:</strong> Mon–Sat, 9:00 AM – 7:00 PM</li>
        </ul>
      </div></section>
    </>
  );
}
