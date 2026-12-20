import Link from "next/link";
import Image from "next/image";
import TourCard from "@/components/TourCard";
import Arcs from "@/components/Arcs";
import { site, tours } from "@/lib/site";

const features = [
  { ico: "🧭", title: "Tailor-Made Itineraries", text: "Every trip is designed around your interests, pace and budget." },
  { ico: "💰", title: "Best Price Guarantee", text: "Transparent pricing with no hidden costs, ever." },
  { ico: "🛡️", title: "Safe & Trusted", text: "Verified hotels, licensed guides and 24/7 on-trip support." },
  { ico: "🌍", title: "Domestic & International", text: "From the Himalayas to Europe — we take you everywhere." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image className="hero-bg" src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=75"
          alt="Traveller on a scenic road trip with New Era Travels and Tours" fill priority sizes="100vw" />
        <Arcs />
        <div className="container">
          <p className="eyebrow">New Era Travels and Tours Pvt. Ltd.</p>
          <h1>{site.tagline.split(" ").slice(0, 2).join(" ")} <em>{site.tagline.split(" ").slice(2).join(" ")}</em></h1>
          <p>Discover handpicked tour packages, holiday getaways and unforgettable adventures, planned by travel experts who care.</p>
          <div className="actions">
            <Link href="/tours" className="btn btn-primary">Explore Tours →</Link>
            <Link href="/contact" className="btn btn-ghost">Plan My Trip</Link>
          </div>
        </div>
      </section>

      <div className="stats"><div className="container">
        <div><b>5,000+</b>Happy Travellers</div><div><b>120+</b>Destinations</div>
        <div><b>10+</b>Years Experience</div><div><b>4.9★</b>Customer Rating</div>
      </div></div>

      <section>
        <div className="container">
          <div className="section-head"><span>Popular Packages</span><h2>Trending Tour Packages</h2>
            <p>Our most loved holiday and tour packages, crafted for every kind of traveller.</p></div>
          <div className="grid">{tours.slice(0, 3).map((t) => <TourCard key={t.slug} tour={t} />)}</div>
          <p style={{ textAlign: "center", marginTop: "2.5rem" }}><Link href="/tours" className="btn btn-outline">View All Tours</Link></p>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="section-head"><span>Why New Era</span><h2>Travel the New Era Way</h2>
            <p>We are a full-service tourism company making travel simple, safe and memorable.</p></div>
          <div className="grid">{features.map((f) => (
            <div className="feature" key={f.title}><div className="ico">{f.ico}</div><h3>{f.title}</h3><p>{f.text}</p></div>))}</div>
        </div>
      </section>

      <section className="testi">
        <div className="container">
          <div className="section-head"><span>Testimonials</span><h2>What Our Travellers Say</h2></div>
          <div className="grid">
            <blockquote>“Perfectly organised trek. Guides were amazing and every detail was handled.”<cite>— Sample review</cite></blockquote>
            <blockquote>“Our honeymoon was a dream. Thank you New Era for the wonderful planning!”<cite>— Sample review</cite></blockquote>
            <blockquote>“Great prices and quick support throughout the trip. Highly recommended.”<cite>— Sample review</cite></blockquote>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container"><div className="cta">
          <h2>Ready for Your Next Adventure?</h2>
          <p style={{ marginBottom: "1.6rem", opacity: .9 }}>Tell us your dream destination and we'll build the perfect itinerary.</p>
          <Link href="/contact" className="btn btn-ghost">Get a Free Quote</Link>
        </div></div>
      </section>
    </>
  );
}
