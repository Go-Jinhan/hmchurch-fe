import PageHeader from "@/components/common/PageHeader";
import LocationSection from "@/components/contact/LocationSection";
import TransportSection from "@/components/contact/TransportSection";

export default function ContactPage() {
  return (
    <div className="w-full min-h-screen bg-brand-beige dark:bg-[#2A1B12] pt-28">
      {/* 1. Header Banner */}
      <PageHeader
        label="Location"
        title="찾아오시는 길"
        subtitle="분당한마음개혁교회로 오시는 교통편 및 지도 정보를 안내해 드립니다."
        subtitleClassName="text-brand-navy-light/80 dark:text-[#583F2F] font-light text-sm md:text-base max-w-xl mx-auto mt-2 leading-relaxed"
      />

      {/* 2. Map Link and Contact Info */}
      <div id="location" className="scroll-mt-28">
        <LocationSection />
      </div>

      {/* 3. Transport Details */}
      <div id="transport" className="scroll-mt-28">
        <TransportSection />
      </div>
    </div>
  );
}
