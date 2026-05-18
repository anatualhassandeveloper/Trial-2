"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Heart,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Settings,
  User,
  Users,
  FileText,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_NAME } from "@/lib/constants";

const dashboardLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/profile", label: "Profile", icon: User },
  { href: "/dashboard/saved-properties", label: "Saved Properties", icon: Heart },
  { href: "/dashboard/inquiries", label: "Inquiries", icon: MessageSquare },
];

const adminLinks = [
  { href: "/admin", label: "Analytics", icon: BarChart3 },
  { href: "/admin/properties", label: "Properties", icon: Building2 },
  { href: "/admin/leads", label: "Leads", icon: MessageSquare },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

interface DashboardSidebarProps {
  variant?: "dashboard" | "admin";
}

export function DashboardSidebar({ variant = "dashboard" }: DashboardSidebarProps) {
  const pathname = usePathname();
  const links = variant === "admin" ? adminLinks : dashboardLinks;

  return (
    <aside className="hidden w-64 shrink-0 border-r border-neutral-200 bg-white lg:block">
      <div className="sticky top-0 flex h-screen flex-col">
        <div className="border-b border-neutral-200 p-6">
          <Link href="/" className="font-serif text-xl font-semibold text-charcoal-900">
            {SITE_NAME}
          </Link>
          <p className="mt-1 text-xs uppercase tracking-wider text-neutral-400">
            {variant === "admin" ? "Admin Panel" : "Dashboard"}
          </p>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/dashboard" &&
                link.href !== "/admin" &&
                pathname.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-charcoal-900 text-white"
                    : "text-charcoal-600 hover:bg-neutral-100 hover:text-charcoal-900"
                )}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-neutral-200 p-4">
          <Link
            href="/auth/login"
            className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium text-charcoal-600 hover:bg-neutral-100"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Link>
        </div>
      </div>
    </aside>
  );
}
