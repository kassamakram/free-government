'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProgramsMarquee from '../components/ProgramsMarquee';
import AboutProgramSection from '../components/AboutProgramSection';
import AuthenticitySection from '../components/AuthenticitySection';
import EligibilitySection from '../components/EligibilitySection';
import IncomeGuidanceSection from '../components/IncomeGuidanceSection';
import HelpsSection from '../components/HelpsSection';
import DeviceOptionsSection from '../components/DeviceOptionsSection';
import RemindersSection from '../components/RemindersSection';
import ProcessSection from '../components/ProcessSection';
import ApplicationStepsSection from '../components/ApplicationStepsSection';
import StateHelpSection from '../components/StateHelpSection';
import ProvidersSection from '../components/ProvidersSection';
import EditorialSection from '../components/EditorialSection';
import NearbySection from '../components/NearbySection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import Footer from '../components/Footer';
import StateGuideModal from '../components/StateGuideModal';

export default function Home() {
  const [activeGuideState, setActiveGuideState] = useState(null);

  return (
    <div className="site-container">
      {/* 1. Header / Navbar */}
      <Navbar />

      <main id="top">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Government Programs Logo Strip / Marquee */}
        <ProgramsMarquee />

        {/* 4. What Free Government Phone Really Means? */}
        <AboutProgramSection />

        {/* 5. Is the Lifeline Program Authentic? */}
        <AuthenticitySection />

        {/* 6. Are you eligible for free government phones? (Interactive Route Explorer) */}
        <EligibilitySection />

        {/* 7. Income Guidance & Household Size Calculator */}
        <IncomeGuidanceSection />

        {/* 8. How Free Phone WirelessZone Helps You? (4 Features) */}
        <HelpsSection />

        {/* 9. Possible Options you might get for free government phones in 2026 (Device Options) */}
        <DeviceOptionsSection />

        {/* 10. Important Things to Remember (Interactive Reminders) */}
        <RemindersSection />

        {/* 11. The Lifeline Program – How It Works */}
        <ProcessSection />

        {/* 12. Application Steps (01 to 04) */}
        <ApplicationStepsSection />

        {/* 13. Lifeline Application Help by State */}
        <StateHelpSection onOpenGuide={(state) => setActiveGuideState(state)} />

        {/* 14. Which are the most trusted providers that you should consider? */}
        <ProvidersSection />

        {/* 15. A Trusted Name For A Reason (Trust Split) */}
        <EditorialSection />

        {/* 16. How to find a provider of free government phones in my state? (Nearby & Metrics) */}
        <NearbySection />

        {/* 17. What People have to say about us? (Testimonials) */}
        <TestimonialsSection />

        {/* 18. Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* 19. Footer */}
      <Footer />

      {/* State Guide Modal Dialog */}
      {activeGuideState && (
        <StateGuideModal
          stateInfo={activeGuideState}
          onClose={() => setActiveGuideState(null)}
        />
      )}
    </div>
  );
}
