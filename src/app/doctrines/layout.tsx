import { Metadata } from 'next';
import React from 'react';

// prod에 배포되어도 검색엔진에 노출되지 않도록 noindex 처리
export const metadata: Metadata = {
  title: '교리 학습 | 분당한마음개혁교회',
  description: '분당한마음개혁교회 개혁주의 표준문서 학습 플랫폼',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DoctrinesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
