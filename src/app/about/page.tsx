import PageHeader from "@/components/common/PageHeader";
import VisionDetailSection from "@/components/about/VisionDetailSection";
import PublicMissionSection from "@/components/about/PublicMissionSection";
import QuickLinksSection from "@/components/home/QuickLinksSection";
import OnlineChannelsSection from "@/components/home/OnlineChannelsSection";
import FellowshipGallery from "@/components/FellowshipGallery";
import ChurchScriptureSection from "@/components/about/ChurchScriptureSection";
import { fetchAlbumsForServer } from "@/lib/albums";

export default async function AboutPage() {
  const initialAlbums = await fetchAlbumsForServer();

  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28">
      {/* 1. Header Banner */}
      <PageHeader
        label="Introduction"
        title="교회 소개"
        subtitle="성경을 배우고, 성경대로 예배하는 분당한마음개혁교회입니다."
      />

      {/* 2. Identity */}
      <div id="identity" className="scroll-mt-28">
        <VisionDetailSection />
      </div>

      {/* 3. Vision */}
      <PublicMissionSection />

      {/* 5. 교회 안내 및 주요 링크 */}
      <QuickLinksSection />

      {/* 6. Church Scripture Section */}
      <ChurchScriptureSection />

      {/* 7. Online Channel Section */}
      <div id="online-channels" className="scroll-mt-28">
        <OnlineChannelsSection />
      </div>

      {/* 8. Fellowship Gallery (성도의 교제) */}
      <FellowshipGallery initialAlbums={initialAlbums} />
    </div>
  );
}
