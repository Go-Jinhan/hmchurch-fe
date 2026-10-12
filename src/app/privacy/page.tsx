import { PASTOR_PHONE } from "@/data/churchLinks";

const EFFECTIVE_DATE = "2026년 6월 18일";

const PRIVACY_SECTIONS = [
  {
    title: "1. 수집하는 개인정보 항목",
    items: [
      "회원가입 필수 항목: 닉네임, 이름, 전화번호, 이메일, 비밀번호, 한마음개혁교회 등록교인 여부 표시값",
      "서비스 이용 과정에서 자동 생성될 수 있는 항목: 접속 일시, 로그인 세션 쿠키, 서비스 이용 기록",
      "OZic AI 챗봇 이용 시: 질문 및 답변 내용, 접속 기기 환경(OS, 브라우저), 접속 IP 주소 (민감한 개인정보는 입력을 제한합니다.)",
      "비밀번호는 복호화할 수 없는 단방향 해시로 저장합니다.",
    ],
  },
  {
    title: "2. 개인정보의 수집 및 이용 목적",
    items: [
      "회원 식별 및 로그인 기능 제공",
      "문의 신청, 새가족 등록 폼 제출, 관리자 확인 및 교회 사역 관련 연락",
      "등록교인 여부 확인, 부정 가입 또는 허위 정보 입력에 따른 계정 제한 관리",
      "OZic AI 챗봇 서비스 품질 개선, 이상 트래픽 감지 및 실시간 오류 모니터링",
    ],
  },
  {
    title: "3. 개인정보의 보유 및 이용 기간",
    items: [
      "회원 탈퇴 또는 개인정보 수집 및 이용 목적 달성 시까지 보관합니다.",
      "계정 거절, 정지, 퇴장 등 운영상 조치 이력은 분쟁 대응 및 부정 이용 방지를 위해 필요한 기간 동안 보관할 수 있습니다.",
      "관계 법령에 따라 보존할 필요가 있는 경우 해당 법령에서 정한 기간 동안 보관합니다.",
      "웹사이트 방문 기록(접속 로그, IP주소): 3개월 (통신비밀보호법)",
      "OZic AI 챗봇 이용 기록: 서비스 모니터링 및 품질 개선 목적 달성 시까지 보관 후 파기",
    ],
  },
  {
    title: "4. 이용자 및 법정대리인의 권리와 행사 방법",
    items: [
      "이용자는 자신의 개인정보에 대해 열람, 정정, 삭제, 처리정지를 요청할 수 있습니다.",
      "교회는 법적 기준에 따라 만 14세 미만 아동의 회원가입을 허용하지 않으며, 만 14세 미만 아동의 개인정보를 수집하지 않습니다.",
      "요청은 개인정보 보호책임자에게 전화, 서면, 이메일 등으로 연락하여 행사할 수 있으며, 교회는 본인 확인 후 지체 없이 조치합니다.",
      "회원탈퇴 기능이 제공되는 경우 이용자는 직접 회원탈퇴를 통해 개인정보 수집 및 이용 동의를 철회할 수 있습니다.",
    ],
  },
  {
    title: "5. 개인정보의 파기 절차 및 방법",
    items: [
      "개인정보 보유 기간이 지나거나 처리 목적이 달성된 경우 지체 없이 해당 개인정보를 파기합니다.",
      "전자적 파일 형태의 개인정보는 복구 또는 재생할 수 없도록 안전한 방식으로 삭제합니다.",
      "종이 문서에 출력된 개인정보가 있는 경우 분쇄 또는 소각 등의 방법으로 파기합니다.",
    ],
  },
  {
    title: "6. 개인정보의 안전성 확보 조치",
    items: [
      "비밀번호는 단방향 해시 처리하여 저장합니다.",
      "개인정보 접근 권한을 필요한 담당자로 최소화하고, 서비스 운영 과정에서 개인정보가 불필요하게 노출되지 않도록 관리합니다.",
    ],
  },
  {
    title: "7. 개인정보 처리 위탁 및 제3자 제공",
    items: [
      "현재 회원가입 정보는 교회 서비스 운영 목적 범위 안에서 처리하며, 제3자에게 판매하거나 임의 제공하지 않습니다.",
      "서비스 운영을 위해 웹 호스팅, 파일 저장, 문자 발송, 이메일 인증, 소셜 로그인 등 외부 서비스를 이용하는 경우 필요한 범위에서 개인정보 처리를 위탁할 수 있습니다.",
      "실시간 서비스 오류 모니터링 및 알림 전송: Discord Webhook",
      "처리 위탁이 발생하는 경우 수탁자, 위탁 업무의 내용, 처리되는 개인정보 항목을 본 방침 또는 별도 고지사항을 통해 안내합니다.",
    ],
  },
  {
    title: "8. 쿠키의 설치·운영 및 거부",
    items: [
      "서비스는 로그인 상태 유지 및 보안을 위해 인증 쿠키를 사용할 수 있습니다.",
      "이용자는 브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수 있습니다.",
      "쿠키 저장을 거부할 경우 로그인 기반 기능 이용이 제한될 수 있습니다.",
    ],
  },
  {
    title: "9. 개인정보 보호책임자 및 문의처",
    items: [
      "개인정보 보호책임자: 배진한",
      "연락처: 010-6287-7202",
      "이메일: wlsgks6287@gmail.com",
      "개인정보 열람, 정정, 삭제, 처리정지 요청 및 고충 처리는 위 연락처로 문의할 수 있습니다.",
    ],
  },
  {
    title: "10. 권익침해 구제방법",
    items: [
      "이용자는 개인정보침해로 인한 구제를 받기 위하여 개인정보분쟁조정위원회, 한국인터넷진흥원 개인정보침해신고센터 등에 분쟁조정이나 상담을 신청할 수 있습니다.",
      "개인정보침해신고센터: (국번없이) 118, privacy.kisa.or.kr",
      "개인정보분쟁조정위원회: 1833-6972, www.kopico.go.kr",
      "대검찰청: (국번없이) 1301, www.spo.go.kr",
      "경찰청 사이버범죄 신고시스템: (국번없이) 182, ecrm.police.go.kr",
    ],
  },
  {
    title: "11. 개인정보 처리방침의 변경에 관한 사항",
    items: [
      "본 개인정보 처리방침은 시행일(2026년 6월 19일)로부터 적용되며, 법령 및 방침에 따른 변경내용의 추가, 삭제 및 정정이 있는 경우에는 변경사항의 시행 7일 전부터 웹사이트 공지사항을 통해 고지할 것입니다.",
      "본 방침 이전의 개인정보 처리방침 이력은 존재하지 않습니다.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-brand-beige px-6 pt-36 pb-52 dark:bg-[#2A1B12] md:pb-64">
      <section className="mx-auto max-w-3xl">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
            Privacy Policy
          </span>
          <h1 className="mt-2 text-3xl font-bold text-brand-navy dark:text-white">
            개인정보처리방침
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/75">
            분당한마음개혁교회는 회원가입 및 로그인 기반 기능 제공을 위해
            필요한 범위에서 개인정보를 수집·이용하며, 개인정보 보호법 등 관련
            법령에 따라 개인정보를 안전하게 관리합니다.
          </p>
        </div>

        <div className="space-y-4">
          {PRIVACY_SECTIONS.map((section) => (
            <section
              key={section.title}
              data-glass className="relative rounded-2xl bg-[#F1E4D3] p-5 shadow-sm border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 dark:bg-[#32221A]/70"
            >
              <h2 className="text-base font-bold text-brand-navy dark:text-white">
                {section.title}
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-brand-navy-light/80 dark:text-brand-grey/75">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div data-glass className="relative mt-8 rounded-2xl bg-white/45 p-5 text-sm leading-relaxed text-brand-navy-light/80 border border-brand-gold/55 ring-1 ring-inset ring-brand-gold/35 backdrop-blur-xl backdrop-saturate-150 dark:border-white/12 dark:ring-white/8 dark:bg-[#32221A]/70 dark:text-brand-grey/75">
          <p>본 방침은 {EFFECTIVE_DATE}부터 적용됩니다.</p>
        </div>
      </section>
    </main>
  );
}
