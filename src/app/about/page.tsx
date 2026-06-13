import PageHeader from "@/components/common/PageHeader";
import VisionDetailSection from "@/components/about/VisionDetailSection";
import ConfessionSection from "@/components/about/ConfessionSection";
import TheologicalLineageSection from "@/components/lineage/TheologicalLineageSection";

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

      {/* 3. Confession Documents Section */}
      <div id="confession" className="scroll-mt-28">
        <ConfessionSection />
      </div>

      {/* 4. Theological Lineage (믿음의 선조들) */}
      <div id="lineage" className="scroll-mt-28">
        <TheologicalLineageSection />
      </div>
    </div>
  );
}
