"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function SmartSearchSection() {
  const router = useRouter();
  const [listingType, setListingType] = useState("sale");
  const [city, setCity] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [luxuryOnly, setLuxuryOnly] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    params.set("listingType", listingType);
    if (city) params.set("city", city);
    if (bedrooms) params.set("bedrooms", bedrooms);
    if (bathrooms) params.set("bathrooms", bathrooms);
    if (propertyType) params.set("propertyType", propertyType);
    if (luxuryOnly) params.set("luxury", "true");
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <FadeIn className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-600">
            Advanced Search
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-charcoal-900 lg:text-5xl">
            Find Your Perfect Match
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-charcoal-600">
            Filter by location, price, property type, and more to discover
            homes tailored to your lifestyle.
          </p>
        </FadeIn>

        <FadeIn delay={0.2} className="mx-auto mt-12 max-w-4xl">
          <div className="rounded-sm border border-neutral-200 bg-neutral-50 p-6 lg:p-8">
            <Tabs value={listingType} onValueChange={setListingType}>
              <TabsList className="mb-6">
                <TabsTrigger value="sale">Buy</TabsTrigger>
                <TabsTrigger value="rent">Rent</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <Label htmlFor="search-city">City or Neighborhood</Label>
                <Input
                  id="search-city"
                  placeholder="e.g. Austin, Miami"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label>Property Type</Label>
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Any type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="condo">Condo</SelectItem>
                    <SelectItem value="townhouse">Townhouse</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Bedrooms</Label>
                <Select value={bedrooms} onValueChange={setBedrooms}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n}+ beds
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Bathrooms</Label>
                <Select value={bathrooms} onValueChange={setBathrooms}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Any" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4].map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        {n}+ baths
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Min Price</Label>
                <Select value={minPrice} onValueChange={setMinPrice}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="No min" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="250000">$250K</SelectItem>
                    <SelectItem value="500000">$500K</SelectItem>
                    <SelectItem value="1000000">$1M</SelectItem>
                    <SelectItem value="2000000">$2M</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Max Price</Label>
                <Select value={maxPrice} onValueChange={setMaxPrice}>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="No max" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="500000">$500K</SelectItem>
                    <SelectItem value="1000000">$1M</SelectItem>
                    <SelectItem value="2500000">$2.5M</SelectItem>
                    <SelectItem value="5000000">$5M</SelectItem>
                    <SelectItem value="10000000">$10M+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="luxury-only"
                  checked={luxuryOnly}
                  onCheckedChange={(checked) => setLuxuryOnly(checked === true)}
                />
                <Label htmlFor="luxury-only" className="cursor-pointer">
                  Luxury properties only
                </Label>
              </div>
              <Button onClick={handleSearch} size="lg" className="gap-2">
                <Search className="h-4 w-4" />
                Search Properties
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
