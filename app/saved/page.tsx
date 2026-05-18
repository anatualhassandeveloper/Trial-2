"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { PropertyCard } from "@/components/properties/property-card";
import { useSaved } from "@/components/providers/saved-properties-provider";
import { Button } from "@/components/ui/button";
import { mockProperties } from "@/data/mock-data";

export default function SavedPage() {
  const { savedIds, loading } = useSaved();
  const savedProperties = mockProperties.filter((p) =>
    savedIds.includes(p.id)
  );

  return (
    <div className="section-padding pt-32">
      <div className="container-wide">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-600">
            Your Collection
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-charcoal-900">
            Saved Properties
          </h1>
          <p className="mt-2 text-charcoal-600">
            {savedIds.length} {savedIds.length === 1 ? "property" : "properties"} saved
          </p>
        </div>

        {loading ? (
          <p className="text-charcoal-600">Loading saved properties...</p>
        ) : savedProperties.length === 0 ? (
          <div className="rounded-sm border border-neutral-200 bg-white p-12 text-center">
            <Heart className="mx-auto h-12 w-12 text-neutral-300" />
            <p className="mt-4 font-serif text-xl text-charcoal-900">
              No saved properties yet
            </p>
            <p className="mt-2 text-charcoal-600">
              Browse listings and save your favorites to revisit later.
            </p>
            <Button asChild className="mt-6">
              <Link href="/properties">Browse Properties</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {savedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
