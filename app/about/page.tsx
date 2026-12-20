import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us – Trusted Travel Agency & Tour Operator",
  description: "Learn about New Era Travels and Tours Pvt. Ltd., a trusted tourism company creating memorable holidays and guided tours.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <div className="page-hero"><div className="container"><h1>About New Era</h1><p>{site.tagline}</p></div></div>
      <section><div className="container two-col">
        <div className="prose">
          <h2 style={{ marginBottom: "1rem" }}>A New Era of Travel</h2>
          <p>{site.name} is a full-service travel and tourism company. We design personalised holidays, guided tours, adventure treks, honeymoon getaways and pilgrimage journeys across domestic and international destinations.</p>
          <p>Our team of travel experts handles everything: flights, hotels, transfers, sightseeing and visas. All you have to do is enjoy the journey.</p>
          <p><strong>Our mission:</strong> to make travel effortless, affordable and unforgettable for everyone.</p>
        </div>
        <Image src="/logo.png" alt="New Era Travels and Tours logo" width={352} height={352} style={{ margin: "auto" }} />
      </div></section>
    </>
  );
}
