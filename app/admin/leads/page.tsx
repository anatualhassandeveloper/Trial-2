import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const mockLeads = [
  { id: "1", name: "Sarah Mitchell", email: "sarah@email.com", property: "Modern Estate Beverly Hills", status: "new", date: "2026-02-22" },
  { id: "2", name: "James Chen", email: "james@email.com", property: "Craftsman Home Austin", status: "contacted", date: "2026-02-21" },
  { id: "3", name: "Elena Rodriguez", email: "elena@email.com", property: "General Inquiry", status: "scheduled", date: "2026-02-20" },
  { id: "4", name: "Michael Torres", email: "michael@email.com", property: "Waterfront Penthouse Miami", status: "new", date: "2026-02-19" },
];

export default function AdminLeadsPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
        Lead Management
      </h1>
      <p className="mt-1 text-charcoal-600">
        Track and manage client inquiries and leads.
      </p>

      <div className="mt-8 overflow-hidden rounded-sm border border-neutral-200 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50">
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Name</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Email</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Property</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Date</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Status</th>
              <th className="px-4 py-3 text-right font-medium text-charcoal-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockLeads.map((lead) => (
              <tr key={lead.id} className="border-b border-neutral-100 last:border-0">
                <td className="px-4 py-3 font-medium">{lead.name}</td>
                <td className="px-4 py-3 text-charcoal-600">{lead.email}</td>
                <td className="px-4 py-3 text-charcoal-600">{lead.property}</td>
                <td className="px-4 py-3 text-neutral-400">{lead.date}</td>
                <td className="px-4 py-3">
                  <Badge variant={lead.status === "new" ? "gold" : "outline"}>
                    {lead.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <Select defaultValue={lead.status}>
                    <SelectTrigger className="h-8 w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="contacted">Contacted</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
