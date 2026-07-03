"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/AuthProvider";

export default function AdminAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, status } = useAuth();

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      const redirect = encodeURIComponent(pathname || "/admin");
      router.replace(`/login?next=${redirect}`);
      return;
    }

    if (user?.role !== "ADMIN") {
      localStorage.removeItem("hm_admin_token");
      alert("관리자 권한이 없어 어드민 페이지에 접근할 수 없습니다.");
      router.replace("/");
    }
  }, [pathname, router, status, user?.role]);

  if (status !== "authenticated" || user?.role !== "ADMIN") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-beige dark:bg-[#1C120D]">
        <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-brand-gold" />
      </div>
    );
  }

  return <>{children}</>;
}
