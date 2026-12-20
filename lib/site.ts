export const site = {
  name: "New Era Travels and Tours Pvt. Ltd.",
  shortName: "New Era Travels",
  tagline: "Journeys Beyond Horizons",
  description:
    "New Era Travels and Tours Pvt. Ltd. – your trusted tourism company for holiday packages, guided tours, trekking, honeymoon trips, pilgrimage tours and international travel. Book custom tour packages at the best prices.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.newera-travels.com", // TODO: replace with your real domain
  phone: "+91-00000-00000", // TODO
  email: "info@newera-travels.com", // TODO
  address: "Your Office Address, City, Country", // TODO
  keywords: [
    "New Era Travels", "New Era Tours", "travel agency", "tourism company", "tour packages",
    "holiday packages", "travel and tours", "honeymoon packages", "adventure tours", "trekking tours",
    "pilgrimage tours", "international tours", "family vacation", "best travel agency", "tour operator",
  ],
};

export type Tour = {
  slug: string; title: string; location: string; days: number; price: number;
  image: string; summary: string; category: string;
};

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=75`;

export const tours: Tour[] = [
  { slug: "himalayan-trek", title: "Himalayan Trekking Adventure", location: "Himalayas", days: 10, price: 899, category: "Adventure",
    image: img("photo-1544735716-392fe2489ffa"), summary: "Snow peaks, mountain villages and sunrise viewpoints with expert guides." },
  { slug: "beach-escape", title: "Tropical Beach Escape", location: "Maldives", days: 6, price: 1299, category: "Honeymoon",
    image: img("photo-1514282401047-d79a71a590e8"), summary: "Overwater villas, turquoise lagoons and private candle-lit dinners." },
  { slug: "heritage-tour", title: "Golden Heritage Tour", location: "Rajasthan", days: 8, price: 749, category: "Culture",
    image: img("photo-1477587458883-47145ed94245"), summary: "Forts, palaces, desert safaris and authentic local cuisine." },
  { slug: "dubai-city", title: "Dubai City Lights", location: "Dubai, UAE", days: 5, price: 999, category: "International",
    image: img("photo-1512453979798-5ea266f8880c"), summary: "Skyscrapers, desert dunes, souks and a dhow cruise dinner." },
  { slug: "spiritual-journey", title: "Sacred Pilgrimage Journey", location: "Varanasi & Kathmandu", days: 7, price: 649, category: "Pilgrimage",
    image: img("photo-1561361513-2d000a50f0dc"), summary: "Temples, evening aarti on the ghats and peaceful spiritual retreats." },
  { slug: "europe-explorer", title: "Europe Explorer", location: "Paris · Swiss · Rome", days: 12, price: 2499, category: "International",
    image: img("photo-1499856871958-5b9627545d1a"), summary: "Three iconic countries, scenic trains and handpicked hotels." },
];
