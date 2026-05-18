import { mockAgents, mockBlogPosts, mockProperties } from "@/data/mock-data";
import type { Property, PropertyFilters } from "@/types";

function filterMockProperties(filters: PropertyFilters = {}): Property[] {
  let results = [...mockProperties];

  if (filters.listingType) {
    results = results.filter((p) => p.listing_type === filters.listingType);
  }
  if (filters.propertyType) {
    results = results.filter((p) => p.property_type === filters.propertyType);
  }
  if (filters.minPrice) {
    results = results.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters.maxPrice) {
    results = results.filter((p) => p.price <= filters.maxPrice!);
  }
  if (filters.bedrooms) {
    results = results.filter((p) => p.bedrooms >= filters.bedrooms!);
  }
  if (filters.bathrooms) {
    results = results.filter((p) => p.bathrooms >= filters.bathrooms!);
  }
  if (filters.city) {
    results = results.filter((p) =>
      p.city.toLowerCase().includes(filters.city!.toLowerCase())
    );
  }
  if (filters.luxury) {
    results = results.filter((p) => p.luxury);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q)
    );
  }

  switch (filters.sort) {
    case "price_asc":
      results.sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      results.sort((a, b) => b.price - a.price);
      break;
    case "sqft_desc":
      results.sort((a, b) => b.sqft - a.sqft);
      break;
    case "newest":
    default:
      results.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
  }

  return results;
}

export async function getProperties(filters: PropertyFilters = {}) {
  const all = filterMockProperties({ ...filters, page: undefined, limit: undefined });
  const page = filters.page || 1;
  const limit = filters.limit || 12;
  const start = (page - 1) * limit;

  return {
    properties: all.slice(start, start + limit),
    total: all.length,
  };
}

export async function getFeaturedProperties(limit = 4) {
  return mockProperties.filter((p) => p.featured).slice(0, limit);
}

export async function getLuxuryProperties(limit = 6) {
  return mockProperties.filter((p) => p.luxury).slice(0, limit);
}

export async function getPropertyBySlug(slug: string) {
  return mockProperties.find((p) => p.slug === slug) || null;
}

export async function getSimilarProperties(property: Property, limit = 3) {
  return mockProperties
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.city === property.city || p.property_type === property.property_type)
    )
    .slice(0, limit);
}

export async function getAllPropertySlugs() {
  return mockProperties.map((p) => ({ slug: p.slug }));
}

export function getMockProperties() {
  return mockProperties;
}

export function getMockAgents() {
  return mockAgents;
}

export function getMockBlogPosts() {
  return mockBlogPosts;
}
