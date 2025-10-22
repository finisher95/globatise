// src/pages/destinations/Destinations.jsx
import React from "react";
import { Link } from "react-router-dom";

const DESTS = [
  { slug: "usa", name: "USA", img: "/images/destinations/usa/hero.jpg", flag: "/images/flags/usa.png" },
  { slug: "uk", name: "United Kingdom", img: "/images/destinations/uk/hero.jpg", flag: "/images/flags/uk.png" },
  { slug: "canada", name: "Canada", img: "/images/destinations/canada/hero.jpg", flag: "/images/flags/canada.png" },
  { slug: "australia", name: "Australia", img: "/images/destinations/australia/hero.jpg", flag: "/images/flags/australia.png" },
  { slug: "germany", name: "Germany", img: "/images/destinations/germany/hero.jpg", flag: "/images/flags/germany.png" },
  { slug: "europe", name: "Europe", img: "/images/destinations/europe/hero.jpg", flag: "/images/flags/europe.png" },
  { slug: "sea-middle-east", name: "SEA & Middle East", img: "/images/destinations/sea/hero.jpg", flag: "/images/flags/sea.png" },
  { slug: "new-zealand", name: "New Zealand", img: "/images/destinations/nz/hero.jpg", flag: "/images/flags/nz.png" },
];


export default function Destinations() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4">Study destinations</h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTS.map((d) => (
            <Link
              to={`/destinations/${d.slug}`}
              key={d.slug}
              className="group block rounded-2xl overflow-hidden shadow hover:shadow-lg transition transform hover:-translate-y-1 bg-white"
            >
              <div className="h-40 relative">
                <img
                  src={d.img}
                  alt={d.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute left-3 bottom-3 bg-black/40 text-white px-3 py-1 rounded-full flex items-center gap-2">
                  <img
                    src={d.flag}
                    alt={d.name}
                    className="h-5 w-7 rounded-sm object-cover"
                  />
                  <span className="text-sm font-semibold">{d.name}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{d.name}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Top universities, scholarships and visa guidance.
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
