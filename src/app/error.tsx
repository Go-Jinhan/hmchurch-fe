"use client";

import { useEffect } from "react";
import { reportBrowserError } from "@/lib/monitoring/browser";

import StatusPage from "@/components/common/StatusPage";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => { reportBrowserError(error); }, [error]);
  return (
    <StatusPage
      status="500"
      eyebrow="Temporary Error"
      title="잠시 문제가 발생했습니다."
      description="페이지를 불러오는 중 예상하지 못한 문제가 생겼습니다. 잠시 후 다시 시도하시거나, 필요한 안내 페이지로 이동해 주세요."
      imageCaption="일시적인 오류일 수 있습니다. 다시 시도해도 문제가 계속되면 교회로 문의해 주세요."
      primaryAction={{
        label: "다시 시도",
        onClick: unstable_retry,
        icon: "retry",
      }}
      secondaryAction={{
        label: "홈으로 이동",
        href: "/",
        icon: "home",
      }}
      quickLinks={[
        {
          label: "홈으로 돌아가기",
          href: "/",
          icon: "home",
        },
        {
          label: "오시는 길",
          href: "/contact",
          icon: "map-pin",
        },
      ]}
    />
  );
}
