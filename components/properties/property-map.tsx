"use client";

import { MapPin } from "lucide-react";
import type { Property } from "@/types";

interface PropertyMapProps {
  properties: Property[];
  selectedId?: string;
  onSelect?: (id: string) => void;
}

export function PropertyMap({ properties, selectedId, onSelect }: PropertyMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (apiKey && properties.length > 0) {
    const center = properties[0];
    const markers = properties
      .map(
        (p) =>
          `markers=color:0xc4a962%7Clabel:${p.price >= 1000000 ? "M" : "H"}%7C${p.latitude},${p.longitude}`
      )
      .join("&");

    const mapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${center.latitude},${center.longitude}&zoom=10&size=600x400&maptype=roadmap&${markers}&key=${apiKey}`;

    return (
      <div className="relative overflow-hidden rounded-sm border border-neutral-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mapUrl}
          alt="Property locations map"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-[300px] flex-col items-center justify-center rounded-sm border border-neutral-200 bg-neutral-100 p-8 text-center">
      <MapPin className="h-10 w-10 text-gold-500" />
      <p className="mt-4 font-serif text-lg font-semibold text-charcoal-900">
        Interactive Map
      </p>
      <p className="mt-2 max-w-xs text-sm text-charcoal-600">
        {properties.length} properties in this area. Add your Google Maps API key
        to enable the interactive map.
      </p>
      <div className="mt-6 grid w-full max-w-sm gap-2">
        {properties.slice(0, 5).map((p) => (
          <button
            key={p.id}
            onClick={() => onSelect?.(p.id)}
            className={`flex items-center gap-2 rounded-sm border px-3 py-2 text-left text-sm transition-colors ${
              selectedId === p.id
                ? "border-gold-500 bg-gold-50"
                : "border-neutral-200 bg-white hover:border-neutral-300"
            }`}
          >
            <MapPin className="h-3 w-3 shrink-0 text-gold-500" />
            <span className="truncate">{p.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
