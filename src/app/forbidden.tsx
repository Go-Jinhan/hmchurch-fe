import StatusPage from "@/components/common/StatusPage";

export default function Forbidden() {
  return (
    <StatusPage
      status="403"
      eyebrow="Access Restricted"
      title="접근 권한이 없습니다."
      description="이 페이지는 허용된 사용자만 이용할 수 있습니다. 권한이 필요하신 경우 교회 담당자에게 문의해 주세요."
      imageCaption="권한이 필요한 페이지입니다. 필요한 안내는 공개 페이지에서 먼저 확인하실 수 있습니다."
      primaryAction={{
        label: "홈으로 이동",
        href: "/",
        icon: "home",
      }}
      secondaryAction={{
        label: "관리자 로그인",
        href: "/login?next=/admin",
        icon: "login",
      }}
      quickLinks={[
        {
          label: "홈으로 돌아가기",
          href: "/",
          icon: "home",
        },
        {
          label: "관리자 로그인",
          href: "/login?next=/admin",
          icon: "login",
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
