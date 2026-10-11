"use client";

import { useEffect } from "react";
import StatusPage from "@/components/common/StatusPage";

interface OzicErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function OzicError({ error, reset }: OzicErrorProps) {
  useEffect(() => {
    console.error("[OZic AI Runtime Error]:", error);
  }, [error]);

  const handleReset = () => {
    try {
      sessionStorage.removeItem("OZIC_CHAT_TURNS");
      sessionStorage.removeItem("OZIC_CHAT_IS_STREAMING");
    } catch (e) {
      console.warn("Failed to clear sessionStorage:", e);
    }
    reset();
  };

  return (
    <StatusPage
      status="500"
      eyebrow="OZic AI Temporary Error"
      title="OZic AI 이용에 불편을 드려 죄송합니다."
      description={
        <>
          <p>
            신원균 목사님의 설교와 신학 자료를 안내해 드리는 도중 예기치 못한 문제가 발생했습니다.
            잦은 오류로 인해 서비스 이용에 불편을 드려 진심으로 죄송합니다.
          </p>
          <div className="rounded-2xl border border-brand-gold/30 bg-brand-gold/10 p-4 text-sm leading-relaxed text-brand-navy dark:border-brand-gold/20 dark:bg-brand-gold/5 dark:text-brand-beige">
            <p className="font-bold text-brand-gold-dark dark:text-brand-gold flex items-center gap-1.5 mb-1.5 text-xs sm:text-sm">
              <span>💡</span> 성도님들의 넓은 양해를 부탁드립니다
            </p>
            <p className="text-xs sm:text-[13px] leading-relaxed text-brand-navy-light/95 dark:text-brand-beige/85">
              OZic AI는 외부 무료 AI API(Google Gemini)를 연동하여 교회 성도님들과 방문자분들께{" "}
              <strong>전액 무료로 제공되고 있는 서비스</strong>입니다. 이로 인해 동시 접속량 증가,
              API 일일 무료 쿼터 제한, 네트워크 순간 지연 등에 따라 간혹 일시적인 오류가 발생할 수
              있으니 너그러운 양해를 부탁드립니다.
            </p>
          </div>
        </>
      }
      imageCaption="일시적인 오류일 수 있습니다. 대화를 초기화하고 다시 시도하시거나 잠시 후 이용해 주세요."
      primaryAction={{
        label: "대화 초기화하고 다시 시도",
        onClick: handleReset,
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
          label: "목사님 자료실 (NotebookLM)",
          href: "/pastor",
          icon: "book-open",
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
