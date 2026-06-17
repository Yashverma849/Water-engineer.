import FooterSection from "@/components/footer/FooterSection";
import PartnerSection from "@/components/partner/PartnerSection";
import DevelopingSection from "@/components/developing/DevelopingSection";
import HeroSection from "@/components/hero/HeroSection";
import ServicesSection from "@/components/services/ServicesSection";
import StatisticsSection from "@/components/statistics/StatisticsSection";
import WhatWeDoSection from "@/components/what-we-do/WhatWeDoSection";
import WhoWeAreSection from "@/components/who-we-are/WhoWeAreSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhatWeDoSection />
      <ServicesSection />
      <DevelopingSection />
      <StatisticsSection />
      <WhoWeAreSection />
      <PartnerSection />
      <FooterSection />
    </main>
  );
}
