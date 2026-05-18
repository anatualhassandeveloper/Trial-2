export const SITE_NAME = "ANATU HOME ESTATE";
export const SITE_TAGLINE = "Exceptional Homes for Modern Living";
export const SITE_URL = process.env.APP_BASE_URL || "http://localhost:3000";

export const CONTACT = {
  name: "Anatu Alhassan",
  email: "Anetualhassan111@gmail.com",
  phone: "0542913883",
  location: "Accra, Ghana",
};

export const NAV_LINKS = [
  { href: "/properties", label: "Properties" },
  { href: "/buy", label: "Buy" },
  { href: "/sell", label: "Sell" },
  { href: "/rent", label: "Rent" },
  { href: "/luxury", label: "Luxury" },
  { href: "/agents", label: "Agents" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Insights" },
];

export const PROPERTY_CATEGORIES = [
  {
    title: "Buy",
    href: "/buy",
    description: "Find your dream home with verified listings",
    items: ["Houses", "Condos", "Townhouses", "New Construction"],
  },
  {
    title: "Rent",
    href: "/rent",
    description: "Premium rentals in prime locations",
    items: ["Apartments", "Houses", "Luxury Rentals", "Short-term"],
  },
  {
    title: "Luxury",
    href: "/luxury",
    description: "Extraordinary properties for discerning buyers",
    items: ["Estates", "Penthouses", "Waterfront", "Architectural"],
  },
  {
    title: "Sell",
    href: "/sell",
    description: "Maximize your property value",
    items: ["Home Valuation", "Marketing", "Staging", "Closing Support"],
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Professional Excellence",
    description:
      "Our team brings decades of combined experience in residential and luxury real estate markets.",
    icon: "Award",
  },
  {
    title: "Complete Transparency",
    description:
      "Clear pricing, honest guidance, and no hidden fees throughout your entire journey.",
    icon: "Shield",
  },
  {
    title: "Verified Listings",
    description:
      "Every property is thoroughly vetted for accuracy, quality, and market value.",
    icon: "CheckCircle",
  },
  {
    title: "Expert Agents",
    description:
      "Dedicated specialists who understand local markets and your unique needs.",
    icon: "Users",
  },
  {
    title: "Personalized Support",
    description:
      "Tailored recommendations and white-glove service from search to closing.",
    icon: "Heart",
  },
  {
    title: "Streamlined Process",
    description:
      "Modern tools and efficient workflows that save you time at every step.",
    icon: "Zap",
  },
];

export const TESTIMONIALS = [
  {
    id: "1",
    name: "Sarah Mitchell",
    role: "First-time Buyer",
    location: "Austin, TX",
    content:
      "ANATU HOME ESTATE made our first home purchase feel effortless. Their transparency and patience throughout the process gave us complete confidence.",
    rating: 5,
  },
  {
    id: "2",
    name: "James Chen",
    role: "Property Investor",
    location: "Miami, FL",
    content:
      "I've worked with many brokerages, but ANATU HOME ESTATE's market insights and off-market access helped me secure three exceptional investment properties.",
    rating: 5,
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    role: "Luxury Home Seller",
    location: "Beverly Hills, CA",
    content:
      "They positioned our estate perfectly and delivered a sale above asking in just 12 days. Truly world-class marketing and negotiation.",
    rating: 5,
  },
];
