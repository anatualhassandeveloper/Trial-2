import { DashboardSidebar } from "@/components/dashboard/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen pt-20">
      <DashboardSidebar variant="dashboard" />
      <div className="flex-1 bg-neutral-50 p-6 lg:p-8">{children}</div>
    </div>
  );
}
