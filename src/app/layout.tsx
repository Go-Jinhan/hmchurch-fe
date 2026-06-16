import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqWidget from "@/components/faq/FaqWidget";
import { SpeedInsights } from "@vercel/speed-insights/next";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const siteUrl = "https://www.reformedchurch.or.kr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "분당한마음개혁교회",
  description: "장로교 개혁주의를 표방하는 분당한마음개혁교회입니다.",
  openGraph: {
    title: "분당한마음개혁교회",
    description: "장로교 개혁주의를 표방하는 분당한마음개혁교회입니다.",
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
    description: "장로교 개혁주의를 표방하는 분당한마음개혁교회입니다.",
    images: ["/images/hmchurch-img.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased" suppressHydrationWarning>
      <body className={`${notoSansKr.className} min-h-full flex flex-col`} suppressHydrationWarning>
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <FaqWidget />
        <SpeedInsights />
      </body>
    </html>
  );
}
