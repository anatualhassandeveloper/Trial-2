import Link from "next/link";
import { ArrowRight, Home, Key, Search, Shield } from "lucide-react";
import { PropertyCard } from "@/components/properties/property-card";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/home/cta-section";
import { createMetadata } from "@/lib/metadata";
import { getProperties } from "@/services/properties";

export const metadata = createMetadata({
  title: "Buy a Home",
  description:
    "Find your dream home with verified listings, expert guidance, and a seamless buying experience.",
  path: "/buy",
});

const STEPS = [
  { icon: Search, title: "Discover", desc: "Browse curated listings matched to your criteria" },
  { icon: Home, title: "Tour", desc: "Schedule private viewings with expert agents" },
  { icon: Shield, title: "Secure", desc: "Navigate offers, inspections, and closing with confidence" },
  { icon: Key, title: "Move In", desc: "Welcome home with ongoing support from our team" },
];

export default async function BuyPage() {
  const { properties } = await getProperties({
    listingType: "sale",
    limit: 6,
  });

  return (
    <>
      <section className="section-padding bg-charcoal-900 pt-32 text-white">
        <div className="container-wide">
          <FadeIn>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-400">
              Buy With Confidence
            </p>
            <h1 className="mt-2 max-w-3xl font-serif text-5xl font-semibold lg:text-6xl">
              Your Journey to Homeownership Starts Here
            </h1>
            <p className="mt-4 max-w-xl text-lg text-neutral-300">
              From first-time buyers to seasoned investors, we provide the
              expertise and support you need to find the perfect home.
            </p>
            <Button variant="gold" size="lg" className="mt-8" asChild>
              <Link href="/properties?listingType=sale">
                Browse Homes for Sale
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid gap-8 md:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm bg-gold-100 text-gold-600">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-charcoal-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-neutral-50">
        <div className="container-wide">
          <h2 className="font-serif text-3xl font-semibold text-charcoal-900">
            Homes for Sale
          </h2>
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
