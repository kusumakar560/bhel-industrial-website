import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TechnologiesPageHero from '@/app/components/TechnologiesPageHero';
import TechnologiesContent from '@/app/components/TechnologiesContent';

export default function TechnologiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <TechnologiesPageHero />
      <TechnologiesContent />
      <Footer />
    </main>
  );
}
