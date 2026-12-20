import type { Metadata } from "next";
import TourCard from "@/components/TourCard";
import { site, tours } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tour Packages – Holiday, Adventure, Honeymoon & International Tours",
  description: "Browse New Era Travels and Tours packages: trekking, beach holidays, heritage tours, pilgrimage and international trips at the best prices.",
  alternates: { canonical: "/tours" },
};

const jsonLd = {
  "@context": "https://schema.org", "@type": "ItemList",
  itemListElement: tours.map((t, i) => ({
    "@type": "ListItem", position: i + 1,
    item: { "@type": "TouristTrip", name: t.title, description: t.summary, url: `${site.url}/tours#${t.slug}`,
      offers: { "@type": "Offer", price: t.price, priceCurrency: "USD" } },
  })),
};

export default function ToursPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="page-hero"><div className="container"><h1>Our Tour Packages</h1><p>Handpicked journeys for every traveller</p></div></div>
      <section><div className="container"><div className="grid">{tours.map((t) => <TourCard key={t.slug} tour={t} />)}</div></div></section>
    </>
  );
}
