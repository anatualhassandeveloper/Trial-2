"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bath, Bed, Heart, Maximize, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSaved } from "@/components/providers/saved-properties-provider";
import { formatPrice } from "@/lib/utils";
import type { Property } from "@/types";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  variant?: "default" | "featured" | "horizontal";
  className?: string;
}

export function PropertyCard({
  property,
  variant = "default",
  className,
}: PropertyCardProps) {
  const { isSaved, toggleSave } = useSaved();
  const saved = isSaved(property.id);
  const imageUrl =
    property.images?.[0]?.image_url ||
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop";

  if (variant === "horizontal") {
    return (
      <Link
        href={`/properties/${property.slug}`}
        className={cn("group flex gap-4 card-lift rounded-sm bg-white p-3", className)}
      >
        <div className="relative h-28 w-40 shrink-0 overflow-hidden rounded-sm img-zoom">
          <Image
            src={imageUrl}
            alt={property.title}
            fill
            className="object-cover"
            sizes="160px"
          />
        </div>
        <div className="flex flex-1 flex-col justify-center">
          <p className="font-serif text-lg font-semibold text-charcoal-900">
            {formatPrice(property.price, property.listing_type)}
          </p>
          <p className="text-sm text-charcoal-600">{property.title}</p>
          <p className="mt-1 flex items-center gap-1 text-xs text-neutral-400">
            <MapPin className="h-3 w-3" />
            {property.city}, {property.state}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <motion.article
      className={cn(
        "group card-lift overflow-hidden rounded-sm bg-white",
        variant === "featured" && "lg:col-span-2",
        className
      )}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <Link href={`/properties/${property.slug}`} className="block">
        <div
          className={cn(
            "relative overflow-hidden img-zoom",
            variant === "featured" ? "aspect-[16/10]" : "aspect-[4/3]"
          )}
        >
          <Image
            src={imageUrl}
            alt={property.title}
            fill
            className="object-cover"
            sizes={
              variant === "featured"
                ? "(max-width: 1024px) 100vw, 66vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="absolute left-4 top-4 flex gap-2">
            {property.luxury && <Badge variant="luxury">Luxury</Badge>}
            {property.featured && <Badge variant="gold">Featured</Badge>}
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSave(property.id);
            }}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-all hover:bg-white"
            aria-label={saved ? "Remove from saved" : "Save property"}
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-colors",
                saved ? "fill-gold-500 text-gold-500" : "text-charcoal-600"
              )}
            />
          </button>

          <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <p className="font-serif text-2xl font-semibold text-white">
              {formatPrice(property.price, property.listing_type)}
            </p>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-serif text-xl font-semibold text-charcoal-900 group-hover:text-gold-600 transition-colors">
                {formatPrice(property.price, property.listing_type)}
              </p>
              <h3 className="mt-1 text-sm font-medium text-charcoal-700 line-clamp-1">
                {property.title}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-neutral-400">
                <MapPin className="h-3 w-3 shrink-0" />
                {property.address}, {property.city}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-4 border-t border-neutral-100 pt-4 text-xs text-charcoal-600">
            <span className="flex items-center gap-1.5">
              <Bed className="h-3.5 w-3.5 text-neutral-400" />
              {property.bedrooms} beds
            </span>
            <span className="flex items-center gap-1.5">
              <Bath className="h-3.5 w-3.5 text-neutral-400" />
              {property.bathrooms} baths
            </span>
            <span className="flex items-center gap-1.5">
              <Maximize className="h-3.5 w-3.5 text-neutral-400" />
              {property.sqft.toLocaleString()} sqft
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
