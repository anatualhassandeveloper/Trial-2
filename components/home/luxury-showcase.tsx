"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import type { Property } from "@/types";

interface LuxuryShowcaseProps {
  properties: Property[];
}

export function LuxuryShowcase({ properties }: LuxuryShowcaseProps) {
  const hero = properties[0];
  const secondary = properties.slice(1, 3);

  if (!hero) return null;

  return (
    <section className="relative overflow-hidden bg-navy-900">
      <div className="section-padding">
        <div className="container-wide">
          <FadeIn className="mb-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-400">
                Luxury Collection
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-white lg:text-5xl">
                Extraordinary Properties
              </h2>
              <p className="mt-3 max-w-lg text-neutral-300">
                An exclusive portfolio of the world&apos;s most remarkable
                residences, curated for discerning buyers.
              </p>
            </div>
            <Button variant="gold" asChild>
              <Link href="/luxury">
                Explore Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </FadeIn>

          <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
            <motion.div
              className="relative lg:col-span-8"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                href={`/properties/${hero.slug}`}
                className="group relative block aspect-[16/10] overflow-hidden rounded-sm"
              >
                <Image
                  src={
                    hero.images?.[0]?.image_url ||
                    "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop"
                  }
                  alt={hero.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <p className="text-sm font-medium uppercase tracking-wider text-gold-400">
                    {hero.city}, {hero.state}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-white lg:text-4xl">
                    {hero.title}
                  </h3>
                  <p className="mt-2 font-serif text-2xl text-gold-400">
                    {formatPrice(hero.price, hero.listing_type)}
                  </p>
                </div>
              </Link>
            </motion.div>

            <div className="grid gap-4 lg:col-span-4 lg:grid-rows-2">
              {secondary.map((property) => (
                <Link
                  key={property.id}
                  href={`/properties/${property.slug}`}
                  className="group relative block aspect-[4/3] overflow-hidden rounded-sm lg:aspect-auto"
                >
                  <Image
                    src={
                      property.images?.[0]?.image_url ||
                      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop"
                    }
                    alt={property.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-serif text-lg font-semibold text-white">
                      {property.title}
                    </h3>
                    <p className="mt-1 text-sm text-gold-400">
                      {formatPrice(property.price, property.listing_type)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
