import Link from "next/link";
import {
  Building2,
  Heart,
  MessageSquare,
  TrendingUp,
} from "lucide-react";
import { PropertyCard } from "@/components/properties/property-card";
import { Button } from "@/components/ui/button";
import { mockProperties } from "@/data/mock-data";
import { createMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/constants";

export const metadata = createMetadata({
  title: "Dashboard",
  description: `Your ${SITE_NAME} dashboard.`,
  path: "/dashboard",
});

const stats = [
  { label: "Saved Properties", value: "3", icon: Heart },
  { label: "Active Inquiries", value: "2", icon: MessageSquare },
  { label: "Viewed Listings", value: "12", icon: Building2 },
  { label: "Market Alerts", value: "5", icon: TrendingUp },
];

export default function DashboardPage() {
  const recent = mockProperties.slice(0, 3);

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
        Welcome Back
      </h1>
      <p className="mt-1 text-charcoal-600">
        Here is an overview of your real estate activity.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-sm border border-neutral-200 bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <stat.icon className="h-5 w-5 text-gold-500" />
            </div>
            <p className="mt-4 font-serif text-3xl font-semibold text-charcoal-900">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-charcoal-600">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-charcoal-900">
            Recently Viewed
          </h2>
          <Button variant="outline" size="sm" asChild>
            <Link href="/properties">Browse More</Link>
          </Button>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recent.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
