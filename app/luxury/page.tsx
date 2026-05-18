import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "@/components/properties/property-card";
import { LuxuryShowcase } from "@/components/home/luxury-showcase";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/home/cta-section";
import { createMetadata } from "@/lib/metadata";
import { getLuxuryProperties, getProperties } from "@/services/properties";

export const metadata = createMetadata({
  title: "Luxury Collection",
  description:
    "Explore an exclusive portfolio of extraordinary luxury properties for discerning buyers.",
  path: "/luxury",
});

export default async function LuxuryPage() {
  const [luxury, { properties, total }] = await Promise.all([
    getLuxuryProperties(3),
    getProperties({ luxury: true, limit: 12 }),
  ]);

  return (
    <>
      <section className="relative flex min-h-[70vh] items-end overflow-hidden pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&h=1080&fit=crop')",
          }}
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="section-padding relative w-full pb-16">
          <div className="container-wide">
            <FadeIn>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-400">
                Luxury Collection
              </p>
              <h1 className="mt-2 max-w-3xl font-serif text-5xl font-semibold text-white lg:text-7xl">
                Extraordinary Properties for Extraordinary Lives
              </h1>
              <p className="mt-4 max-w-xl text-lg text-white/80">
                Curated residences that define luxury living — architectural
                masterpieces, waterfront estates, and urban penthouses.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <LuxuryShowcase properties={luxury} />

      <section className="section-padding">
        <div className="container-wide">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-charcoal-900">
                All Luxury Listings
              </h2>
              <p className="mt-2 text-charcoal-600">{total} properties</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/properties?luxury=true">
                View All
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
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
