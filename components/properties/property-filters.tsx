"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { Search, X } from "lucide-react";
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

export function PropertyFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    listingType: searchParams.get("listingType") || "",
    propertyType: searchParams.get("propertyType") || "",
    city: searchParams.get("city") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    bedrooms: searchParams.get("bedrooms") || "",
    bathrooms: searchParams.get("bathrooms") || "",
    luxury: searchParams.get("luxury") === "true",
    sort: searchParams.get("sort") || "newest",
  });

  const applyFilters = useCallback(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== "false") {
        params.set(key, String(value));
      }
    });
    router.push(`/properties?${params.toString()}`);
  }, [filters, router]);

  const clearFilters = () => {
    setFilters({
      search: "",
      listingType: "",
      propertyType: "",
      city: "",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
      bathrooms: "",
      luxury: false,
      sort: "newest",
    });
    router.push("/properties");
  };

  const update = (key: string, value: string | boolean) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-semibold text-charcoal-900">
          Filters
        </h2>
        <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1">
          <X className="h-3 w-3" />
          Clear
        </Button>
      </div>

      <div>
        <Label htmlFor="filter-search">Search</Label>
        <div className="relative mt-1.5">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <Input
            id="filter-search"
            placeholder="Address, city, keyword..."
            value={filters.search}
            onChange={(e) => update("search", e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div>
        <Label>Listing Type</Label>
        <Select
          value={filters.listingType}
          onValueChange={(v) => update("listingType", v)}
        >
          <SelectTrigger className="mt-1.5">
            <SelectValue placeholder="Buy or Rent" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sale">For Sale</SelectItem>
            <SelectItem value="rent">For Rent</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Property Type</Label>
        <Select
          value={filters.propertyType}
          onValueChange={(v) => update("propertyType", v)}
        >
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
        <Label htmlFor="filter-city">City</Label>
        <Input
          id="filter-city"
          placeholder="City name"
          value={filters.city}
          onChange={(e) => update("city", e.target.value)}
          className="mt-1.5"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Min Price</Label>
          <Select
            value={filters.minPrice}
            onValueChange={(v) => update("minPrice", v)}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="No min" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="250000">$250K</SelectItem>
              <SelectItem value="500000">$500K</SelectItem>
              <SelectItem value="1000000">$1M</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Max Price</Label>
          <Select
            value={filters.maxPrice}
            onValueChange={(v) => update("maxPrice", v)}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="No max" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="500000">$500K</SelectItem>
              <SelectItem value="1000000">$1M</SelectItem>
              <SelectItem value="2500000">$2.5M</SelectItem>
              <SelectItem value="5000000">$5M</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Bedrooms</Label>
          <Select
            value={filters.bedrooms}
            onValueChange={(v) => update("bedrooms", v)}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n}+
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Bathrooms</Label>
          <Select
            value={filters.bathrooms}
            onValueChange={(v) => update("bathrooms", v)}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  {n}+
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="filter-luxury"
          checked={filters.luxury}
          onCheckedChange={(checked) => update("luxury", checked === true)}
        />
        <Label htmlFor="filter-luxury" className="cursor-pointer">
          Luxury only
        </Label>
      </div>

      <div>
        <Label>Sort By</Label>
        <Select value={filters.sort} onValueChange={(v) => update("sort", v)}>
          <SelectTrigger className="mt-1.5">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="price_asc">Price: Low to High</SelectItem>
            <SelectItem value="price_desc">Price: High to Low</SelectItem>
            <SelectItem value="sqft_desc">Largest First</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button onClick={applyFilters} className="w-full">
        Apply Filters
      </Button>
    </div>
  );
}
