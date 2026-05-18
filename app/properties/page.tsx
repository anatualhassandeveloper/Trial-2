import { Suspense } from "react";
import { PropertiesClient } from "@/components/properties/properties-client";
import { createMetadata } from "@/lib/metadata";
import { getProperties } from "@/services/properties";
import type { PropertyFilters, SearchParams } from "@/types";

export const metadata = createMetadata({
  title: "Properties",
  description:
    "Browse premium residential and luxury properties across the United States.",
  path: "/properties",
});

function parseFilters(searchParams: SearchParams): PropertyFilters {
  const get = (key: string) => {
    const val = searchParams[key];
    return typeof val === "string" ? val : undefined;
  };

  return {
    search: get("search"),
    listingType: get("listingType") as PropertyFilters["listingType"],
    propertyType: get("propertyType") as PropertyFilters["propertyType"],
    city: get("city"),
    minPrice: get("minPrice") ? Number(get("minPrice")) : undefined,
    maxPrice: get("maxPrice") ? Number(get("maxPrice")) : undefined,
    bedrooms: get("bedrooms") ? Number(get("bedrooms")) : undefined,
    bathrooms: get("bathrooms") ? Number(get("bathrooms")) : undefined,
    luxury: get("luxury") === "true",
    sort: (get("sort") as PropertyFilters["sort"]) || "newest",
    page: get("page") ? Number(get("page")) : 1,
    limit: 12,
  };
}

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const filters = parseFilters(params);
  const { properties, total } = await getProperties(filters);
  const totalPages = Math.ceil(total / (filters.limit || 12));

  return (
    <Suspense>
      <PropertiesClient
        properties={properties}
        total={total}
        currentPage={filters.page || 1}
        totalPages={totalPages}
      />
    </Suspense>
  );
}
