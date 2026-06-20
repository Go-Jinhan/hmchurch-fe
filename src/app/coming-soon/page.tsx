import type { Metadata } from "next";
import StatusPage from "@/components/common/StatusPage";

export const metadata: Metadata = {
  title: "준비 중 | 분당한마음개혁교회",
  description: "분당한마음개혁교회에서 준비 중인 페이지입니다.",
};

export default function ComingSoonPage() {
  return (
    <StatusPage
      status="Soon"
      eyebrow="Coming Soon"
      title="이 페이지는 준비 중입니다."
      description="더 정확하고 유익한 안내를 드리기 위해 내용을 정리하고 있습니다. 지금은 아래 주요 페이지를 이용해 주세요."
      imageCaption="필요한 안내를 차분히 준비하고 있습니다. 곧 더 나은 내용으로 찾아뵙겠습니다."
      primaryAction={{
        label: "홈으로 이동",
        href: "/",
        icon: "home",
      }}
      secondaryAction={{
        label: "예배 안내 보기",
        href: "/services",
        icon: "calendar",
      }}
      quickLinks={[
        {
          label: "홈으로 돌아가기",
          href: "/",
          icon: "home",
        },
        {
          label: "예배 안내",
          href: "/services",
          icon: "calendar",
        },
        {
          label: "찾아오시는 길",
          href: "/contact",
          icon: "map-pin",
        },
      ]}
    />
  );
}
