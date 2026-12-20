import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline} – Tour & Holiday Packages`, template: `%s | New Era Travels and Tours` },
  description: site.description,
  keywords: site.keywords,
  applicationName: site.shortName,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", url: site.url, siteName: site.name, locale: "en_US",
    title: `${site.name} – ${site.tagline}`, description: site.description,
    images: [{ url: "/logo.png", width: 352, height: 352, alt: site.name }],
  },
  twitter: { card: "summary_large_image", title: `${site.name} – ${site.tagline}`, description: site.description, images: ["/logo.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport: Viewport = { themeColor: "#b3141c" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: site.name, alternateName: "New Era Travels", slogan: site.tagline,
  url: site.url, logo: `${site.url}/logo.png`, image: `${site.url}/logo.png`,
  description: site.description, telephone: site.phone, email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address },
  priceRange: "$$",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
