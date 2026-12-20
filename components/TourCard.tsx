import Image from "next/image";
import Link from "next/link";
import type { Tour } from "@/lib/site";

export default function TourCard({ tour }: { tour: Tour }) {
  return (
    <article className="card" id={tour.slug}>
      <div className="card-img">
        <Image src={tour.image} alt={`${tour.title} – ${tour.location} tour package`} fill sizes="(max-width:700px) 100vw, 33vw" />
        <span className="tag">{tour.category}</span>
      </div>
      <div className="card-body">
        <h3>{tour.title}</h3>
        <p className="meta">📍 {tour.location} · 🗓 {tour.days} Days / {tour.days - 1} Nights</p>
        <p>{tour.summary}</p>
        <div className="card-foot">
          <span className="price">${tour.price} <small>/ person</small></span>
          <Link href={`/contact?tour=${tour.slug}`} className="btn btn-outline">Enquire</Link>
        </div>
      </div>
    </article>
  );
}
