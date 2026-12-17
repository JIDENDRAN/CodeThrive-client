import React, { useState, useEffect } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';

import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';

import { Hero } from './components/home/Hero';
import { ServicesSection } from './components/home/ServicesSection';
import { ClientsSection } from './components/home/ClientsSection';
import { TestimonialsSection } from './components/home/TestimonialsSection';
import { CtaBanner } from './components/home/CtaBanner';

import { IndustriesPage } from './components/industries/IndustriesPage';
import { AboutPage } from './components/about/AboutPage';
import { ProjectsPage } from './components/projects/ProjectsPage';
import { GalleryPage } from './components/gallery/GalleryPage';
import { InsightsPage } from './components/insights/InsightsPage';
import { ContactPage } from './components/contact/ContactPage';

import { PrivacyPolicyPage } from './components/common/PrivacyPolicyPage';
import { TermsOfServicePage } from './components/common/TermsOfServicePage';
import { NotFoundPage } from './components/common/NotFoundPage';

import { OfferRegistrationPage } from './components/offer/OfferRegistrationPage';

import { ScheduleModal } from './components/contact/ScheduleModal';
import { CookieConsent } from './components/common/CookieConsent';
import { ThriveBot } from './components/common/ThriveBot';
import { LoadingScreen } from './components/common/LoadingScreen';

// All valid application routes
const VALID_TABS = [
  'home',
  'about',
  'industries',
  'projects',
  'gallery',
  'insights',
  'contact',
  'privacy',
  'terms',
  'offer',
];

export default function App() {

  const getInitialTab = () => {
    const hash = window.location.hash.replace('#', '').toLowerCase();

    if (!hash) return 'home';

    return VALID_TABS.includes(hash) ? hash : '404';
  };

  const [activeTab, setActiveTab] = useState(getInitialTab);

  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Handle browser back and forward navigation
  useEffect(() => {

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();

      if (!hash) {
        setActiveTab('home');
        return;
      }

      setActiveTab(
        VALID_TABS.includes(hash) ? hash : '404'
      );
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };

  }, []);

  // Update URL and scroll when page changes
  useEffect(() => {

    if (activeTab === '404') {
      if (window.location.hash !== '#404') {
        window.history.pushState(
          null,
          '',
          window.location.pathname + window.location.search + '#404'
        );
      }
    } else if (activeTab !== 'home') {

      if (window.location.hash !== `#${activeTab}`) {
        window.history.pushState(
          null,
          '',
          window.location.pathname + window.location.search + `#${activeTab}`
        );
      }

    } else {

      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );

    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

  }, [activeTab]);

  return (
    <MotionConfig reducedMotion="user">
    <LoadingScreen isLoading={isLoading} onComplete={() => setIsLoading(false)} />
    <div className="min-h-screen bg-transparent text-[#050B14] flex flex-col font-sans selection:bg-sky-600 selection:text-white overflow-x-hidden w-full">

      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-gradient-to-r from-sky-500 via-indigo-500 to-amber-400 pointer-events-none"
      />

      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content */}
      <main className="flex-grow w-full overflow-x-hidden">

        {/* Home */}
        {activeTab === 'home' && (
          <>
            <Hero setActiveTab={setActiveTab} />

            <ServicesSection setActiveTab={setActiveTab} />

            <ClientsSection />

            <TestimonialsSection />

            <CtaBanner
              setActiveTab={setActiveTab}
              onBookConsultation={() => setIsScheduleOpen(true)}
            />
          </>
        )}

        {/* About */}
        {activeTab === 'about' && (
          <AboutPage setActiveTab={setActiveTab} />
        )}

        {/* Industries */}
        {activeTab === 'industries' && (
          <IndustriesPage setActiveTab={setActiveTab} />
        )}

        {/* Projects */}
        {activeTab === 'projects' && (
          <ProjectsPage setActiveTab={setActiveTab} />
        )}

        {/* Gallery */}
        {activeTab === 'gallery' && (
          <GalleryPage setActiveTab={setActiveTab} />
        )}

        {/* Insights */}
        {activeTab === 'insights' && (
          <InsightsPage setActiveTab={setActiveTab} />
        )}

        {/* Contact */}
        {activeTab === 'contact' && (
          <ContactPage setActiveTab={setActiveTab} />
        )}

        {/* Privacy Policy */}
        {activeTab === 'privacy' && (
          <PrivacyPolicyPage setActiveTab={setActiveTab} />
        )}

        {/* Terms */}
        {activeTab === 'terms' && (
          <TermsOfServicePage setActiveTab={setActiveTab} />
        )}

        {/* Offer Registration */}
        {activeTab === 'offer' && (
          <OfferRegistrationPage setActiveTab={setActiveTab} />
        )}

        {/* Custom 404 Page */}
        {activeTab === '404' && (
          <NotFoundPage setActiveTab={setActiveTab} />
        )}

      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        activeTab={activeTab}
      />

      {/* Overlays */}
      <ScheduleModal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
      />

      <CookieConsent />

      <ThriveBot setActiveTab={setActiveTab} />

    </div>
    </MotionConfig>
  );
}