import PageHeader from "@/components/common/PageHeader";
import ScheduleSection from "@/components/services/ScheduleSection";
import WorshipFeaturesSection from "@/components/services/WorshipFeaturesSection";
import CurriculumSection from "@/components/services/CurriculumSection";
import NewcomerSection from "@/components/services/NewcomerSection";

export default function ServicesPage() {
  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28">
      {/* 1. Header Banner */}
      <PageHeader
        label="Service Guide"
        title="예배 및 훈련 안내"
        subtitle="성경대로 예배하는 분당한마음개혁교회의 예배 일정과 체계적인 교리 교육 커리큘럼을 소개합니다."
      />

      {/* 2. Schedule Tables */}
      <ScheduleSection />

      {/* 3. Worship Features (예배의 다름) */}
      <WorshipFeaturesSection />

      {/* 4. Core Education Curriculum (교리 교육 안내) */}
      <CurriculumSection />

      {/* 5. Welcome Messages for Newcomers (처음 오신 분들) */}
      <NewcomerSection />
    </div>
  );
}
