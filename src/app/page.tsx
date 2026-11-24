import Hero from "@/components/Hero";
import VisionSection from "@/components/home/VisionSection";
import TheologicalLineageSection from "@/components/lineage/TheologicalLineageSection";
import ConfessionTimelineSection from "@/components/landing/ConfessionTimelineSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Area (with Scroll Animation) */}
      <Hero />

      {/* 2. Vision Section */}
      <VisionSection />

      {/* 3. Confession Timeline Section (역사적 신앙고백 타임라인 & 성경 표준) */}
      <div id="confession" className="scroll-mt-28">
        <ConfessionTimelineSection />
      </div>

      {/* 4. Theological Lineage (믿음의 선조들) */}
      <div id="lineage" className="scroll-mt-28">
        <TheologicalLineageSection />
      </div>
    </div>
  );
}
