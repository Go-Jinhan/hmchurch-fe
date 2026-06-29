import PageHeader from "@/components/common/PageHeader";
import ScheduleSection from "@/components/services/ScheduleSection";
import WorshipFeaturesSection from "@/components/services/WorshipFeaturesSection";
import CurriculumSection from "@/components/services/CurriculumSection";
import NewcomerSection from "@/components/services/NewcomerSection";
import WeeklyScriptureSection from "@/components/home/WeeklyScriptureSection";

export default function ServicesPage() {
  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28">
      {/* 1. Header Banner */}
      <PageHeader
        label="Service Guide"
        title="예배 및 교육 안내"
        subtitle={
          <>
            성경대로 예배하는 분당한마음개혁교회의 예배 일정과 예배 안내,
            <br className="hidden min-[421px]:inline" />{" "}
            체계적인 교리 교육 커리큘럼을 소개합니다.
          </>
        }
      />

      {/* 2. Schedule Tables */}
      <div id="schedule" className="scroll-mt-28">
        <ScheduleSection />
      </div>

      {/* 3. Weekly Scripture Section */}
      <WeeklyScriptureSection />

      {/* 4. Worship Features (예배의 다름) */}
      <div id="worship-features" className="scroll-mt-28">
        <WorshipFeaturesSection />
      </div>

      {/* 5. Core Education Curriculum (교리 교육 안내) */}
      <div id="curriculum" className="scroll-mt-28">
        <CurriculumSection />
      </div>

      {/* 6. Welcome Messages for Newcomers (처음 오신 분들) */}
      <div id="newcomer" className="scroll-mt-28">
        <NewcomerSection />
      </div>
    </div>
  );
}
