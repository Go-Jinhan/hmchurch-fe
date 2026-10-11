import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import GlassGlowProvider from "@/components/common/GlassGlowProvider";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const siteUrl = "https://www.reformedchurch.or.kr";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "분당한마음개혁교회",
  description: "정통 장로교 개혁주의를 표방하는 분당한마음개혁교회입니다.",
  openGraph: {
    title: "분당한마음개혁교회",
    description: "정통 장로교 개혁주의를 표방하는 분당한마음개혁교회입니다.",
    url: siteUrl,
    images: [
      {
        url: "/images/hmchurch-img.jpg",
        width: 1200,
        height: 630,
        alt: "분당한마음개혁교회",
      },
    ],
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: "분당한마음개혁교회",
    description: "정통 장로교 개혁주의를 표방하는 분당한마음개혁교회입니다.",
    images: ["/images/hmchurch-img.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');if(s==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${notoSansKr.className} min-h-full flex flex-col`} suppressHydrationWarning>
        <GlassGlowProvider />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
