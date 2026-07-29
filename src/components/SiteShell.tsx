"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";
import FaqWidget from "@/components/faq/FaqWidget";
import { AuthProvider } from "@/components/auth/AuthProvider";

const Header = dynamic(() => import("@/components/Header"), { ssr: false });

/**
 * 공개 사이트 크롬(GNB/Footer/FAQ 위젯)을 렌더링한다.
 * 어드민(/admin) 경로에서는 자체 사이드바 레이아웃을 사용하므로 크롬을 숨긴다.
 */
export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const isOzic = pathname?.startsWith("/ozic");

  if (isAdmin) {
    return <>{children}</>;
  }

  // ozic 챗 페이지는 풀스크린 — Footer와 FAQ 플로팅 위젯(입력창과 겹침)을 제외
  if (isOzic) {
    return (
      <AuthProvider>
        <Header />
        <main className="flex-1 flex flex-col min-w-0 max-w-full overflow-x-clip">{children}</main>
      </AuthProvider>
    );
  }

  return (
    <AuthProvider>
      <Header />
      <main className="flex-1 flex flex-col min-w-0 max-w-full overflow-x-clip">{children}</main>
      <Footer />
      <FaqWidget />
    </AuthProvider>
  );
}
