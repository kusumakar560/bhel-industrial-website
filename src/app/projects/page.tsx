import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectsSection from '@/app/components/ProjectsSection';
import ProjectsPageHero from '@/app/components/ProjectsPageHero';

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <ProjectsPageHero />
      <ProjectsSection />
      <Footer />
    </main>
  );
}