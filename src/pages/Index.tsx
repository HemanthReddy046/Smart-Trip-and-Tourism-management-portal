import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SearchSection } from "@/components/SearchSection";
import { TransportationSection } from "@/components/TransportationSection";
import { DestinationsSection } from "@/components/DestinationsSection";
import { TourismSection } from "@/components/TourismSection";
import { PackagesSection } from "@/components/PackagesSection";
import { GallerySection } from "@/components/GallerySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { SmartPlanMaker } from "@/components/SmartPlanMaker";
import { AIAssistant } from "@/components/AIAssistant";
import { MyBookingsModal } from "@/components/MyBookingsModal";

const Index = () => {
  const [showBookings, setShowBookings] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onShowBookings={() => setShowBookings(true)} />
      <HeroSection />
      <SearchSection />
      <TransportationSection />
      <DestinationsSection />
      <TourismSection />
      <PackagesSection />
      <GallerySection />
      <TestimonialsSection />
      <FeaturesSection />
      <ContactSection />
      <Footer />
      
      {/* Floating Action Buttons - Fixed positioning to avoid collision */}
      <SmartPlanMaker />
      <AIAssistant />
      
      <MyBookingsModal open={showBookings} onClose={() => setShowBookings(false)} />
    </div>
  );
};

export default Index;
