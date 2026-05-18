import { Badge } from "@/components/ui/badge";
import { mockProperties } from "@/data/mock-data";

const mockInquiries = [
  {
    id: "1",
    property: mockProperties[0],
    message: "Interested in scheduling a viewing this weekend.",
    status: "new" as const,
    created_at: "2026-02-20T10:00:00Z",
  },
  {
    id: "2",
    property: mockProperties[2],
    message: "Would like more information about the neighborhood.",
    status: "contacted" as const,
    created_at: "2026-02-18T14:30:00Z",
  },
];

const statusColors = {
  new: "gold" as const,
  contacted: "outline" as const,
  scheduled: "default" as const,
  closed: "outline" as const,
  archived: "outline" as const,
};

export default function InquiriesPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
        My Inquiries
      </h1>
      <p className="mt-1 text-charcoal-600">
        Track your property inquiries and viewing requests.
      </p>

      <div className="mt-8 space-y-4">
        {mockInquiries.map((inquiry) => (
          <div
            key={inquiry.id}
            className="rounded-sm border border-neutral-200 bg-white p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-medium text-charcoal-900">
                  {inquiry.property.title}
                </h3>
                <p className="mt-1 text-sm text-charcoal-600">
                  {inquiry.message}
                </p>
                <p className="mt-2 text-xs text-neutral-400">
                  {new Date(inquiry.created_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <Badge variant={statusColors[inquiry.status]}>
                {inquiry.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
