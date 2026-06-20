import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminAuthGuard from "@/components/admin/AdminAuthGuard";
import { AuthProvider } from "@/components/auth/AuthProvider";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthProvider>
      <AdminAuthGuard>
        <div className="min-h-screen bg-brand-beige dark:bg-[#1C120D] md:flex">
          <AdminSidebar />
          <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-10">
            <div className="max-w-6xl mx-auto">{children}</div>
          </main>
        </div>
      </AdminAuthGuard>
    </AuthProvider>
  );
}
