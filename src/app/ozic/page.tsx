import type { Metadata } from "next";
import OzicChat from "@/components/ozic/OzicChat";

export const metadata: Metadata = {
  title: "OZic(오직) — AI에게 질문하기 | 한마음개혁교회",
  description:
    "신원균 목사님의 설교와 신학 자료를 바탕으로 답변하는 한마음개혁교회 AI 조력자 OZic(오직)입니다.",
};

export default function OzicPage() {
  return (
    <div className="h-dvh w-full max-w-full overflow-x-hidden overflow-y-hidden bg-brand-beige pt-20 dark:bg-[#2A1B12] md:pt-24">
      <OzicChat />
    </div>
  );
}
