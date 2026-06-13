import PageHeader from "@/components/common/PageHeader";
import VisionDetailSection from "@/components/about/VisionDetailSection";
import QuickLinksSection from "@/components/home/QuickLinksSection";
import WeeklyScriptureSection from "@/components/home/WeeklyScriptureSection";
import OnlineChannelsSection from "@/components/home/OnlineChannelsSection";
import FellowshipGallery from "@/components/FellowshipGallery";

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28">
      {/* 1. Header Banner */}
      <PageHeader
        label="Introduction"
        title="교회 소개"
        subtitle="성경을 배우고, 성경대로 예배하는 분당한마음개혁교회입니다."
      />

      {/* 2. Core Vision Detail */}
      <div id="vision" className="scroll-mt-28">
        <VisionDetailSection />
      </div>

      {/* 3. 교회 안내 및 주요 링크 */}
      <QuickLinksSection />

      {/* 4. Weekly Scripture Section */}
      <WeeklyScriptureSection />

      {/* 5. Online Channel Section */}
      <div id="online-channels" className="scroll-mt-28">
        <OnlineChannelsSection />
      </div>

      {/* 6. Fellowship Gallery (성도의 교제) */}
      <div id="fellowship" className="scroll-mt-28">
        <FellowshipGallery />
      </div>
    </div>
  );
}
