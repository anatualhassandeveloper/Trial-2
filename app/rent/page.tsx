import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "@/components/properties/property-card";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/home/cta-section";
import { createMetadata } from "@/lib/metadata";
import { getProperties } from "@/services/properties";

export const metadata = createMetadata({
  title: "Rent",
  description:
    "Discover premium rental properties in prime locations across the United States.",
  path: "/rent",
});

export default async function RentPage() {
  const { properties, total } = await getProperties({
    listingType: "rent",
    limit: 9,
  });

  return (
    <>
      <section className="section-padding bg-charcoal-900 pt-32 text-white">
        <div className="container-wide">
          <FadeIn>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-400">
              Premium Rentals
            </p>
            <h1 className="mt-2 font-serif text-5xl font-semibold lg:text-6xl">
              Find Your Next Rental
            </h1>
            <p className="mt-4 max-w-xl text-lg text-neutral-300">
              Quality rental properties in desirable neighborhoods, vetted for
              comfort and convenience.
            </p>
            <Button variant="gold" size="lg" className="mt-8" asChild>
              <Link href="/properties?listingType=rent">
                View All Rentals
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <p className="text-charcoal-600">{total} rentals available</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
