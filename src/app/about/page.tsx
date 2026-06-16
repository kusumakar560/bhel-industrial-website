import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutSection from '@/app/components/AboutSection';
import SegmentsSection from '@/app/components/SegmentsSection';
import ResearchSection from '@/app/components/ResearchSection';
import SustainabilitySection from '@/app/components/SustainabilitySection';
import InvestorsSection from '@/app/components/InvestorsSection';
import ContactSection from '@/app/components/ContactSection';
import AboutPageHero from '@/app/components/AboutPageHero';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <AboutPageHero />
      <AboutSection />
      <SegmentsSection />
      <ResearchSection />
      <SustainabilitySection />
      <InvestorsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}