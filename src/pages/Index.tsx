import HeroSection from "@/components/HeroSection";
import EventDetailsBar from "@/components/EventDetailsBar";
import AgendaSection from "@/components/AgendaSection";
import PanelThemesSection from "@/components/PanelThemesSection";
import PricingSection from "@/components/PricingSection";
import VenueSection from "@/components/VenueSection";
import SponsorsSection from "@/components/SponsorsSection";
import StickyFooter from "@/components/StickyFooter";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <EventDetailsBar />
      <AgendaSection />
      <PanelThemesSection />
      <PricingSection />
      <SponsorsSection />
      <VenueSection />
      <StickyFooter />
    </main>
  );
};

export default Index;
