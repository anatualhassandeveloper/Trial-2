import {
  Building2,
  Eye,
  MessageSquare,
  TrendingUp,
  Users,
} from "lucide-react";
import { mockProperties } from "@/data/mock-data";
import { createMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/constants";

export const metadata = createMetadata({
  title: "Admin Dashboard",
  description: `${SITE_NAME} admin panel.`,
  path: "/admin",
});

const stats = [
  { label: "Total Properties", value: mockProperties.length, icon: Building2, change: "+2 this month" },
  { label: "Leads Generated", value: 47, icon: MessageSquare, change: "+12 this week" },
  { label: "Inquiries", value: 23, icon: TrendingUp, change: "8 pending" },
  { label: "Registered Users", value: 156, icon: Users, change: "+18 this month" },
];

export default function AdminDashboardPage() {
  const popular = mockProperties.filter((p) => p.featured).slice(0, 5);

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
        Admin Dashboard
      </h1>
      <p className="mt-1 text-charcoal-600">
        Overview of platform performance and activity.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-sm border border-neutral-200 bg-white p-6"
          >
            <stat.icon className="h-5 w-5 text-gold-500" />
            <p className="mt-4 font-serif text-3xl font-semibold text-charcoal-900">
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-medium text-charcoal-900">
              {stat.label}
            </p>
            <p className="mt-1 text-xs text-neutral-400">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="rounded-sm border border-neutral-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-gold-500" />
            <h2 className="font-serif text-xl font-semibold text-charcoal-900">
              Popular Listings
            </h2>
          </div>
          <div className="mt-4 space-y-3">
            {popular.map((p, i) => (
              <div
                key={p.id}
                className="flex items-center justify-between border-b border-neutral-100 pb-3 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium text-charcoal-900">
                    {p.title}
                  </p>
                  <p className="text-xs text-neutral-400">
                    {p.city}, {p.state}
                  </p>
                </div>
                <span className="text-xs text-neutral-400">
                  {120 - i * 15} views
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-sm border border-neutral-200 bg-white p-6">
          <h2 className="font-serif text-xl font-semibold text-charcoal-900">
            Traffic Overview
          </h2>
          <div className="mt-6 flex h-48 items-end gap-2">
            {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-sm bg-gold-500/80"
                  style={{ height: `${height}%` }}
                />
                <span className="text-[10px] text-neutral-400">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
