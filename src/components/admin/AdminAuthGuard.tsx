"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getAdminToken } from "@/lib/adminApi";

export default function AdminAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // localStorage 접근은 클라이언트에서만 가능하므로 마이크로태스크로 지연 처리한다.
    void Promise.resolve().then(() => {
      const token = getAdminToken();
      if (!token) {
        // 로그인 후 원래 가려던 페이지로 돌아오도록 redirect 파라미터 전달
        const redirect = encodeURIComponent(pathname || "/admin");
        router.replace(`/admin/login?redirect=${redirect}`);
        return;
      }
      setAuthorized(true);
    });
  }, [router, pathname]);

  if (!authorized) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-gold" />
      </div>
    );
  }

  return <>{children}</>;
}
