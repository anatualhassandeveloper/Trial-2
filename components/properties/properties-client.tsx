"use client";

import { Suspense, useState } from "react";
import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { PropertyCard } from "@/components/properties/property-card";
import { PropertyFilters } from "@/components/properties/property-filters";
import { PropertyMap } from "@/components/properties/property-map";
import { Button } from "@/components/ui/button";
import type { Property } from "@/types";
import Link from "next/link";

interface PropertiesClientProps {
  properties: Property[];
  total: number;
  currentPage: number;
  totalPages: number;
}

function PropertiesContent({
  properties,
  total,
  currentPage,
  totalPages,
}: PropertiesClientProps) {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="section-padding pt-28">
      <div className="container-wide">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-600">
            Browse Listings
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-charcoal-900 lg:text-5xl">
            Properties
          </h1>
          <p className="mt-2 text-charcoal-600">
            {total} {total === 1 ? "property" : "properties"} found
          </p>
        </div>

        <div className="flex gap-8">
          <aside className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-28 rounded-sm border border-neutral-200 bg-white p-6">
              <Suspense fallback={<div>Loading filters...</div>}>
                <PropertyFilters />
              </Suspense>
            </div>
          </aside>

          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between gap-4">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 lg:hidden"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>

              <div className="ml-auto flex items-center gap-2">
                <Button
                  variant={view === "grid" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button
                  variant={view === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setView("list")}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {showFilters && (
              <div className="mb-6 rounded-sm border border-neutral-200 bg-white p-6 lg:hidden">
                <PropertyFilters />
              </div>
            )}

            <div className="mb-8">
              <PropertyMap properties={properties} />
            </div>

            {properties.length === 0 ? (
              <div className="rounded-sm border border-neutral-200 bg-white p-12 text-center">
                <p className="font-serif text-xl text-charcoal-900">
                  No properties match your criteria
                </p>
                <p className="mt-2 text-charcoal-600">
                  Try adjusting your filters or search terms.
                </p>
                <Button asChild className="mt-6">
                  <Link href="/properties">Clear Filters</Link>
                </Button>
              </div>
            ) : view === "grid" ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {properties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    variant="horizontal"
                  />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <Link
                      key={page}
                      href={`/properties?page=${page}`}
                      className={`flex h-10 w-10 items-center justify-center rounded-sm text-sm font-medium transition-colors ${
                        page === currentPage
                          ? "bg-charcoal-900 text-white"
                          : "border border-neutral-200 text-charcoal-600 hover:border-charcoal-900"
                      }`}
                    >
                      {page}
                    </Link>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PropertiesClient(props: PropertiesClientProps) {
  return (
    <Suspense fallback={<div className="section-padding pt-28">Loading...</div>}>
      <PropertiesContent {...props} />
    </Suspense>
  );
}
