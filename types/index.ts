export type UserRole = "user" | "agent" | "admin";

export type ListingType = "sale" | "rent";
export type PropertyType =
  | "house"
  | "condo"
  | "townhouse"
  | "apartment"
  | "land"
  | "luxury";

export type InquiryStatus =
  | "new"
  | "contacted"
  | "scheduled"
  | "closed"
  | "archived";

export interface Profile {
  id: string;
  full_name: string | null;
  email: string;
  phone: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  address: string;
  city: string;
  state: string;
  country: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  property_type: PropertyType;
  listing_type: ListingType;
  featured: boolean;
  luxury: boolean;
  latitude: number;
  longitude: number;
  amenities?: string[];
  year_built?: number;
  lot_size?: number;
  agent_id?: string;
  created_at: string;
  images?: PropertyImage[];
  agent?: Agent;
}

export interface PropertyImage {
  id: string;
  property_id: string;
  image_url: string;
  sort_order: number;
}

export interface Agent {
  id: string;
  full_name: string;
  bio: string;
  email: string;
  phone: string;
  avatar_url: string;
  specialization: string;
  experience_years?: number;
  properties_sold?: number;
}

export interface Inquiry {
  id: string;
  property_id: string | null;
  user_id: string | null;
  full_name: string;
  email: string;
  phone: string | null;
  message: string;
  status: InquiryStatus;
  created_at: string;
  property?: Property;
}

export interface SavedProperty {
  id: string;
  user_id: string;
  property_id: string;
  created_at: string;
  property?: Property;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featured_image: string;
  published: boolean;
  category?: string;
  read_time?: number;
  created_at: string;
}

export interface SiteSettings {
  id: string;
  brand_name: string;
  logo: string | null;
  socials: Record<string, string>;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export interface PropertyFilters {
  listingType?: ListingType;
  propertyType?: PropertyType;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  city?: string;
  neighborhood?: string;
  luxury?: boolean;
  search?: string;
  sort?: "price_asc" | "price_desc" | "newest" | "sqft_desc";
  page?: number;
  limit?: number;
}

export interface SearchParams {
  [key: string]: string | string[] | undefined;
}
