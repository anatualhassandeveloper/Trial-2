import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "@/components/properties/property-card";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import type { Property } from "@/types";

interface FeaturedPropertiesProps {
  properties: Property[];
}

export function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-wide">
        <FadeIn className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-600">
              Curated Selection
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-charcoal-900 lg:text-5xl">
              Featured Properties
            </h2>
            <p className="mt-3 max-w-lg text-charcoal-600">
              Handpicked listings representing the finest in residential and
              luxury real estate across the United States.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/properties">
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </FadeIn>

        <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.slice(0, 3).map((property, i) => (
            <StaggerItem
              key={property.id}
              className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-1" : ""}
            >
              <PropertyCard
                property={property}
                variant={i === 0 ? "featured" : "default"}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
