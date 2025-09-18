import AboutSection from "@/components/landing/about-section";
import CommunityImpactSection from "@/components/landing/community-impact-section";
import FeaturesSection from "@/components/landing/features-section";
import GetInvolvedSection from "@/components/landing/get-involved-section";
import GovDashboardSection from "@/components/landing/gov-dashboard-section";
import HeroSection from "@/components/landing/hero-section";
import HowItWorksSection from "@/components/landing/how-it-works-section";
import ImpactCounters from "@/components/landing/impact-counters";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ImpactCounters />
      <AboutSection />
      <FeaturesSection />
      <HowItWorksSection />
      <GovDashboardSection />
      <CommunityImpactSection />
      <GetInvolvedSection />
    </>
  );
}
