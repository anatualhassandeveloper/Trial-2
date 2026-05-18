import { mockAgents, mockBlogPosts, mockProperties } from "@/data/mock-data";
import { createClient } from "@/lib/supabase/server";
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

  const page = filters.page || 1;
  const limit = filters.limit || 12;
  const start = (page - 1) * limit;

  return results.slice(start, start + limit);
}

export async function getProperties(filters: PropertyFilters = {}) {
  const supabase = await createClient();

  if (!supabase) {
    const all = filterMockProperties({ ...filters, page: undefined, limit: undefined });
    const page = filters.page || 1;
    const limit = filters.limit || 12;
    const start = (page - 1) * limit;
    return {
      properties: all.slice(start, start + limit),
      total: all.length,
    };
  }

  let query = supabase
    .from("properties")
    .select("*, property_images(*)", { count: "exact" });

  if (filters.listingType) query = query.eq("listing_type", filters.listingType);
  if (filters.propertyType) query = query.eq("property_type", filters.propertyType);
  if (filters.minPrice) query = query.gte("price", filters.minPrice);
  if (filters.maxPrice) query = query.lte("price", filters.maxPrice);
  if (filters.bedrooms) query = query.gte("bedrooms", filters.bedrooms);
  if (filters.bathrooms) query = query.gte("bathrooms", filters.bathrooms);
  if (filters.city) query = query.ilike("city", `%${filters.city}%`);
  if (filters.luxury) query = query.eq("luxury", true);
  if (filters.search) {
    query = query.or(
      `title.ilike.%${filters.search}%,city.ilike.%${filters.search}%,address.ilike.%${filters.search}%`
    );
  }

  switch (filters.sort) {
    case "price_asc":
      query = query.order("price", { ascending: true });
      break;
    case "price_desc":
      query = query.order("price", { ascending: false });
      break;
    case "sqft_desc":
      query = query.order("sqft", { ascending: false });
      break;
    default:
      query = query.order("created_at", { ascending: false });
  }

  const page = filters.page || 1;
  const limit = filters.limit || 12;
  const from = (page - 1) * limit;
  query = query.range(from, from + limit - 1);

  const { data, count, error } = await query;

  if (error) {
    const all = filterMockProperties(filters);
    return { properties: all, total: all.length };
  }

  const properties = (data || []).map((p) => ({
    ...p,
    images: p.property_images?.sort(
      (a: { sort_order: number }, b: { sort_order: number }) =>
        a.sort_order - b.sort_order
    ),
  }));

  return { properties, total: count || 0 };
}

export async function getFeaturedProperties(limit = 4) {
  const supabase = await createClient();

  if (!supabase) {
    return mockProperties.filter((p) => p.featured).slice(0, limit);
  }

  const { data, error } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("featured", true)
    .limit(limit);

  if (error || !data?.length) {
    return mockProperties.filter((p) => p.featured).slice(0, limit);
  }

  return data.map((p) => ({
    ...p,
    images: p.property_images?.sort(
      (a: { sort_order: number }, b: { sort_order: number }) =>
        a.sort_order - b.sort_order
    ),
  }));
}

export async function getLuxuryProperties(limit = 6) {
  const supabase = await createClient();

  if (!supabase) {
    return mockProperties.filter((p) => p.luxury).slice(0, limit);
  }

  const { data, error } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .eq("luxury", true)
    .limit(limit);

  if (error || !data?.length) {
    return mockProperties.filter((p) => p.luxury).slice(0, limit);
  }

  return data.map((p) => ({
    ...p,
    images: p.property_images?.sort(
      (a: { sort_order: number }, b: { sort_order: number }) =>
        a.sort_order - b.sort_order
    ),
  }));
}

export async function getPropertyBySlug(slug: string) {
  const supabase = await createClient();

  if (!supabase) {
    const property = mockProperties.find((p) => p.slug === slug);
    return property || null;
  }

  const { data, error } = await supabase
    .from("properties")
    .select("*, property_images(*), agents(*)")
    .eq("slug", slug)
    .single();

  if (error || !data) {
    return mockProperties.find((p) => p.slug === slug) || null;
  }

  return {
    ...data,
    images: data.property_images?.sort(
      (a: { sort_order: number }, b: { sort_order: number }) =>
        a.sort_order - b.sort_order
    ),
    agent: data.agents,
  };
}

export async function getSimilarProperties(
  property: Property,
  limit = 3
) {
  const supabase = await createClient();

  if (!supabase) {
    return mockProperties
      .filter(
        (p) =>
          p.id !== property.id &&
          (p.city === property.city || p.property_type === property.property_type)
      )
      .slice(0, limit);
  }

  const { data } = await supabase
    .from("properties")
    .select("*, property_images(*)")
    .neq("id", property.id)
    .or(`city.eq.${property.city},property_type.eq.${property.property_type}`)
    .limit(limit);

  if (!data?.length) {
    return mockProperties
      .filter((p) => p.id !== property.id)
      .slice(0, limit);
  }

  return data.map((p) => ({
    ...p,
    images: p.property_images,
  }));
}

export async function getAllPropertySlugs() {
  const supabase = await createClient();

  if (!supabase) {
    return mockProperties.map((p) => ({ slug: p.slug }));
  }

  const { data } = await supabase.from("properties").select("slug");
  return data || mockProperties.map((p) => ({ slug: p.slug }));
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
