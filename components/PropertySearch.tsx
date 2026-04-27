"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { PropertyItem } from "@/lib/types";

interface Props {
  properties: PropertyItem[];
}

export default function PropertySearch({ properties }: Props) {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("all");
  const [maxPrice, setMaxPrice] = useState(20000000);

  const filtered = useMemo(
    () =>
      properties.filter((item) => {
        const locationMatch = item.location.toLowerCase().includes(location.toLowerCase());
        const typeMatch = type === "all" || item.type === type;
        const priceMatch = item.price <= maxPrice;
        return locationMatch && typeMatch && priceMatch;
      }),
    [location, type, maxPrice, properties]
  );

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto w-[min(1180px,92%)]">
        <div className="mb-8">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Real Estate Discovery</p>
          <h2 className="text-3xl font-bold tracking-tight text-charcoal md:text-4xl">Find High-Potential Properties</h2>
        </div>

        <div className="mb-5 grid gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-luxe md:grid-cols-[1.6fr_1fr_1.4fr] md:items-end">
          <input
            placeholder="Search locality (e.g. Shah Bazar)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-xl border border-black/15 px-3 py-2.5 text-charcoal focus:border-gold focus:outline-none"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-xl border border-black/15 px-3 py-2.5 text-charcoal focus:border-gold focus:outline-none"
          >
            <option value="all">All Types</option>
            <option value="plot">Plot</option>
            <option value="villa">Villa</option>
            <option value="resale">Resale</option>
            <option value="commercial">Commercial</option>
          </select>

          <label className="grid gap-1 text-sm text-charcoal/70">
            Max Price: ₹{maxPrice.toLocaleString("en-IN")}
            <input
              type="range"
              min={1000000}
              max={30000000}
              step={100000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => (
            <article
              key={property.title}
              className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-luxe transition duration-200 hover:-translate-y-1"
            >
              <Image
                src={property.coverImage}
                alt={property.title}
                width={1200}
                height={750}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-5">
                <p className="mb-2 inline-flex rounded-full bg-beige px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-charcoal">
                  {property.type.toUpperCase()}
                </p>
                <h3 className="text-lg font-semibold text-charcoal">{property.title}</h3>
                <p className="mt-1 text-sm text-charcoal/70">{property.location}</p>
                <p className="mt-3 text-xl font-bold text-charcoal">₹{property.price.toLocaleString("en-IN")}</p>
                <p className="mt-1 text-sm text-charcoal/70">{property.areaSqft.toLocaleString("en-IN")} sqft</p>
                <div className="mt-4 flex gap-2">
                  <a
                    className="inline-flex rounded-lg border border-charcoal/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                    href={property.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Map
                  </a>
                  <a
                    className="inline-flex rounded-lg bg-charcoal px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white"
                    href="/contact"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
