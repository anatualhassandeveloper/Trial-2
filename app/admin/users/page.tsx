import { Badge } from "@/components/ui/badge";

const mockUsers = [
  { id: "1", name: "Sarah Mitchell", email: "sarah@email.com", role: "user", joined: "2026-01-15" },
  { id: "2", name: "James Chen", email: "james@email.com", role: "user", joined: "2026-01-20" },
  { id: "3", name: "Victoria Ashford", email: "victoria@anatuhomeestate.com", role: "agent", joined: "2025-12-01" },
  { id: "4", name: "Anatu Alhassan", email: "Anetualhassan111@gmail.com", role: "admin", joined: "2025-11-01" },
];

export default function AdminUsersPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
        User Management
      </h1>
      <p className="mt-1 text-charcoal-600">
        Manage registered users and roles.
      </p>

      <div className="mt-8 overflow-hidden rounded-sm border border-neutral-200 bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50">
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Name</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Email</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Role</th>
              <th className="px-4 py-3 text-left font-medium text-charcoal-600">Joined</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((user) => (
              <tr key={user.id} className="border-b border-neutral-100 last:border-0">
                <td className="px-4 py-3 font-medium">{user.name}</td>
                <td className="px-4 py-3 text-charcoal-600">{user.email}</td>
                <td className="px-4 py-3">
                  <Badge
                    variant={
                      user.role === "admin"
                        ? "luxury"
                        : user.role === "agent"
                          ? "gold"
                          : "outline"
                    }
                  >
                    {user.role}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-neutral-400">{user.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
