import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockProperties } from "@/data/mock-data";
import { formatPrice } from "@/lib/utils";

export default function AdminPropertiesPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
            Property Management
          </h1>
          <p className="mt-1 text-charcoal-600">
            {mockProperties.length} properties listed
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Property
        </Button>
      </div>

      <div className="mt-8 overflow-hidden rounded-sm border border-neutral-200 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50">
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Title</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Location</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Price</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Status</th>
              <th className="px-4 py-3 text-right font-medium text-charcoal-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockProperties.map((p) => (
              <tr key={p.id} className="border-b border-neutral-100 last:border-0">
                <td className="px-4 py-3">
                  <Link href={`/properties/${p.slug}`} className="font-medium hover:text-gold-600">
                    {p.title}
                  </Link>
                </td>
                <td className="px-4 py-3 text-charcoal-600">
                  {p.city}, {p.state}
                </td>
                <td className="px-4 py-3">{formatPrice(p.price, p.listing_type)}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {p.featured && <Badge variant="gold">Featured</Badge>}
                    {p.luxury && <Badge variant="luxury">Luxury</Badge>}
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <Button variant="ghost" size="sm">
                    <Pencil className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
