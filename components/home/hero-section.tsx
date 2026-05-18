"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function HeroSection() {
  const router = useRouter();
  const [listingType, setListingType] = useState("sale");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (listingType) params.set("listingType", listingType);
    if (location) params.set("city", location);
    if (propertyType) params.set("propertyType", propertyType);
    if (maxPrice) params.set("maxPrice", maxPrice);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&h=1080&fit=crop"
          alt="Luxury modern home exterior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="relative z-10 w-full section-padding pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-4xl"
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-gold-400">
              Premium Real Estate
            </p>
            <h1 className="font-serif text-5xl font-semibold leading-[1.1] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
              Find Exceptional Homes Designed For Modern Living
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Discover curated residential and luxury properties with
              transparency, expert guidance, and a seamless experience from
              search to closing.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onSubmit={handleSearch}
            className="mt-12 rounded-sm bg-white p-4 shadow-2xl lg:p-6"
          >
            <div className="grid gap-4 lg:grid-cols-5">
              <div className="lg:col-span-1">
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal-600">
                  Type
                </label>
                <Select value={listingType} onValueChange={setListingType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Buy or Rent" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sale">Buy</SelectItem>
                    <SelectItem value="rent">Rent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="lg:col-span-1">
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal-600">
                  Location
                </label>
                <Input
                  placeholder="City or neighborhood"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  aria-label="Search location"
                />
              </div>

              <div className="lg:col-span-1">
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal-600">
                  Property
                </label>
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger>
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

              <div className="lg:col-span-1">
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-charcoal-600">
                  Max Price
                </label>
                <Select value={maxPrice} onValueChange={setMaxPrice}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any price" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="500000">Up to $500K</SelectItem>
                    <SelectItem value="1000000">Up to $1M</SelectItem>
                    <SelectItem value="2500000">Up to $2.5M</SelectItem>
                    <SelectItem value="5000000">Up to $5M</SelectItem>
                    <SelectItem value="10000000">$10M+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end lg:col-span-1">
                <Button type="submit" variant="default" className="w-full gap-2" size="lg">
                  <Search className="h-4 w-4" />
                  Search
                </Button>
              </div>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Button variant="gold" size="lg" asChild>
              <a href="/properties">
                View Properties
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              asChild
            >
              <a href="/contact">Contact Agent</a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
