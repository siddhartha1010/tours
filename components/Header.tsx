"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "/", label: "Home" }, { href: "/tours", label: "Tours" },
  { href: "/about", label: "About" }, { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <Image src="/logo.png" alt="New Era Travels and Tours logo" width={52} height={52} priority />
          <span><strong>New Era</strong><small>{site.tagline}</small></span>
        </Link>
        <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav className={`nav ${open ? "open" : ""}`} aria-label="Main">
          {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}
          <Link href="/contact" className="btn btn-primary" onClick={() => setOpen(false)}>Book Now</Link>
        </nav>
      </div>
    </header>
  );
}
