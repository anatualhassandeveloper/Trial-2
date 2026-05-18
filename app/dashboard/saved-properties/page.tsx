"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { PropertyCard } from "@/components/properties/property-card";
import { useSaved } from "@/components/providers/saved-properties-provider";
import { Button } from "@/components/ui/button";
import { mockProperties } from "@/data/mock-data";

export default function SavedPropertiesPage() {
  const { savedIds } = useSaved();
  const saved = mockProperties.filter((p) => savedIds.includes(p.id));

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
        Saved Properties
      </h1>
      <p className="mt-1 text-charcoal-600">
        {saved.length} properties in your collection
      </p>

      {saved.length === 0 ? (
        <div className="mt-8 rounded-sm border border-neutral-200 bg-white p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-neutral-300" />
          <p className="mt-4 text-charcoal-600">No saved properties yet.</p>
          <Button asChild className="mt-4">
            <Link href="/properties">Browse Properties</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </div>
  );
}
