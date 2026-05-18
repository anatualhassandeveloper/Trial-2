import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Bath,
  Bed,
  Calendar,
  MapPin,
  Maximize,
  Phone,
  Mail,
} from "lucide-react";
import { PropertyGallery } from "@/components/properties/property-gallery";
import { MortgageCalculator } from "@/components/properties/mortgage-calculator";
import { ScheduleViewingForm } from "@/components/properties/schedule-viewing-form";
import { PropertyCard } from "@/components/properties/property-card";
import { PropertyMap } from "@/components/properties/property-map";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { createMetadata } from "@/lib/metadata";
import { formatPrice } from "@/lib/utils";
import {
  getPropertyBySlug,
  getSimilarProperties,
  getAllPropertySlugs,
} from "@/services/properties";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllPropertySlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return {};

  return createMetadata({
    title: property.title,
    description: property.description.slice(0, 160),
    path: `/properties/${slug}`,
    image: property.images?.[0]?.image_url,
  });
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) notFound();

  const similar = await getSimilarProperties(property);

  return (
    <div className="pt-20">
      <PropertyGallery
        images={property.images || []}
        title={property.title}
      />

      <div className="section-padding">
        <div className="container-wide">
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2">
                {property.luxury && <Badge variant="luxury">Luxury</Badge>}
                {property.featured && <Badge variant="gold">Featured</Badge>}
                <Badge variant="outline">
                  For {property.listing_type === "sale" ? "Sale" : "Rent"}
                </Badge>
                <Badge variant="outline">{property.property_type}</Badge>
              </div>

              <h1 className="mt-4 font-serif text-4xl font-semibold text-charcoal-900 lg:text-5xl">
                {property.title}
              </h1>

              <p className="mt-3 flex items-center gap-2 text-charcoal-600">
                <MapPin className="h-4 w-4 text-gold-500" />
                {property.address}, {property.city}, {property.state}{" "}
                {property.country}
              </p>

              <p className="mt-6 font-serif text-4xl font-semibold text-charcoal-900">
                {formatPrice(property.price, property.listing_type)}
              </p>

              <div className="mt-6 flex flex-wrap gap-6 border-y border-neutral-200 py-6">
                <div className="flex items-center gap-2">
                  <Bed className="h-5 w-5 text-neutral-400" />
                  <span className="text-sm">
                    <strong>{property.bedrooms}</strong> Bedrooms
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="h-5 w-5 text-neutral-400" />
                  <span className="text-sm">
                    <strong>{property.bathrooms}</strong> Bathrooms
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Maximize className="h-5 w-5 text-neutral-400" />
                  <span className="text-sm">
                    <strong>{property.sqft.toLocaleString()}</strong> Sq Ft
                  </span>
                </div>
                {property.year_built && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-neutral-400" />
                    <span className="text-sm">
                      Built <strong>{property.year_built}</strong>
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-8">
                <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                  Overview
                </h2>
                <p className="mt-4 leading-relaxed text-charcoal-600">
                  {property.description}
                </p>
              </div>

              {property.amenities && property.amenities.length > 0 && (
                <div className="mt-10">
                  <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                    Amenities
                  </h2>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {property.amenities.map((amenity: string) => (
                      <div
                        key={amenity}
                        className="rounded-sm border border-neutral-200 px-4 py-3 text-sm text-charcoal-700"
                      >
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-10">
                <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                  Location
                </h2>
                <div className="mt-4 h-[300px]">
                  <PropertyMap properties={[property]} />
                </div>
              </div>

              <div className="mt-10">
                <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                  Nearby
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {[
                    { name: "Lincoln Elementary", type: "School", distance: "0.4 mi" },
                    { name: "Whole Foods Market", type: "Grocery", distance: "0.8 mi" },
                    { name: "Central Park", type: "Park", distance: "1.2 mi" },
                  ].map((place) => (
                    <div
                      key={place.name}
                      className="rounded-sm border border-neutral-200 p-4"
                    >
                      <p className="font-medium text-charcoal-900">{place.name}</p>
                      <p className="text-sm text-neutral-400">
                        {place.type} · {place.distance}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {property.listing_type === "sale" && (
                <MortgageCalculator price={property.price} />
              )}

              <div className="rounded-sm border border-neutral-200 bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                  Schedule a Viewing
                </h3>
                <div className="mt-4">
                  <ScheduleViewingForm
                    propertyId={property.id}
                    propertyTitle={property.title}
                  />
                </div>
              </div>

              {property.agent && (
                <div className="rounded-sm border border-neutral-200 bg-white p-6">
                  <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                    Listing Agent
                  </h3>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="relative h-16 w-16 overflow-hidden rounded-full">
                      <Image
                        src={property.agent.avatar_url}
                        alt={property.agent.full_name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-charcoal-900">
                        {property.agent.full_name}
                      </p>
                      <p className="text-sm text-gold-600">
                        {property.agent.specialization}
                      </p>
                    </div>
                  </div>
                  <Separator className="my-4" />
                  <div className="space-y-2">
                    <a
                      href={`mailto:${property.agent.email}`}
                      className="flex items-center gap-2 text-sm text-charcoal-600 hover:text-charcoal-900"
                    >
                      <Mail className="h-4 w-4" />
                      {property.agent.email}
                    </a>
                    <a
                      href={`tel:${property.agent.phone}`}
                      className="flex items-center gap-2 text-sm text-charcoal-600 hover:text-charcoal-900"
                    >
                      <Phone className="h-4 w-4" />
                      {property.agent.phone}
                    </a>
                  </div>
                  <Button variant="outline" className="mt-4 w-full" asChild>
                    <Link href={`/contact?agent=${property.agent.id}`}>
                      Contact Agent
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </div>

          {similar.length > 0 && (
            <div className="mt-20">
              <h2 className="font-serif text-3xl font-semibold text-charcoal-900">
                Similar Properties
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {similar.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
