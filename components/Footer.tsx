import Link from "next/link";
import Image from "next/image";
import { site, tours } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="cols">
          <div>
            <Image src="/logo.png" alt="New Era logo" width={70} height={70} style={{ borderRadius: "50%", marginBottom: "1rem" }} />
            <h4>{site.name}</h4>
            <p><em>{site.tagline}</em> — handcrafted tours, honest prices and care at every step of your trip.</p>
          </div>
          <div><h4>Explore</h4><ul>
            <li><Link href="/">Home</Link></li><li><Link href="/tours">Tour Packages</Link></li>
            <li><Link href="/about">About Us</Link></li><li><Link href="/contact">Contact</Link></li></ul></div>
          <div><h4>Popular Tours</h4><ul>
            {tours.slice(0, 4).map((t) => <li key={t.slug}><Link href={`/tours#${t.slug}`}>{t.title}</Link></li>)}</ul></div>
          <div><h4>Get in Touch</h4><ul>
            <li>📍 {site.address}</li><li>📞 <a href={`tel:${site.phone}`}>{site.phone}</a></li>
            <li>✉️ <a href={`mailto:${site.email}`}>{site.email}</a></li></ul></div>
        </div>
        <div className="bottom">© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
      </div>
    </footer>
  );
}
