import Hero from "@/components/Hero";
import FellowshipGallery from "@/components/FellowshipGallery";
import VisionSection from "@/components/home/VisionSection";
import QuickLinksSection from "@/components/home/QuickLinksSection";
import WeeklyScriptureSection from "@/components/home/WeeklyScriptureSection";
import OnlineChannelsSection from "@/components/home/OnlineChannelsSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Area (with Scroll Animation) */}
      <Hero />

      {/* 2. Vision Section */}
      <VisionSection />

      {/* 3. Quick Links Grid Section */}
      <QuickLinksSection />

      {/* 4. Weekly Scripture Section */}
      <WeeklyScriptureSection />

      {/* 5. Online Channel Section */}
      <div id="online-channels" className="scroll-mt-28">
        <OnlineChannelsSection />
      </div>

      {/* 6. Fellowship Gallery Section */}
      <FellowshipGallery />
    </div>
  );
}
