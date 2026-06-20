import StatusPage from "@/components/common/StatusPage";

export default function Unauthorized() {
  return (
    <StatusPage
      status="401"
      eyebrow="Login Required"
      title="로그인이 필요한 페이지입니다."
      description="회원 전용 기능을 이용하려면 먼저 로그인해 주세요. 아직 계정이 없다면 회원가입 후 이용하실 수 있습니다."
      imageCaption="로그인 후 이용 가능한 페이지입니다. 필요한 경우 회원가입을 먼저 진행해 주세요."
      primaryAction={{
        label: "로그인",
        href: "/login",
        icon: "login",
      }}
      secondaryAction={{
        label: "회원가입",
        href: "/signup",
        icon: "user-plus",
      }}
      quickLinks={[
        {
          label: "로그인",
          href: "/login",
          icon: "login",
        },
        {
          label: "회원가입",
          href: "/signup",
          icon: "user-plus",
        },
        {
          label: "홈으로 돌아가기",
          href: "/",
          icon: "home",
        },
      ]}
    />
  );
}
