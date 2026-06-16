'use client';

import React, { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const heroSlides = [
{
  image: "https://images.unsplash.com/photo-1632963206438-5da6a50d7868",
  alt: 'Massive thermal power plant cooling towers at dusk, dramatic industrial silhouette against deep navy sky with amber glow',
  eyebrow: 'Power Generation',
  headline: 'Powering India,',
  headline2: 'Towards Viksit Bharat',
  sub: 'India\'s largest engineering enterprise delivers 205+ GW of power generating equipment — transforming the nation\'s energy landscape for over six decades.',
  tag: '205+ GW Supplied',
  tagColor: 'text-sky-blue bg-sky-blue/15 border-sky-blue/30'
},
{
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_10a651f90-1780589855472.png",
  alt: 'Precision industrial turbine manufacturing facility, bright clean workshop, steel components being assembled by engineers',
  eyebrow: 'Manufacturing Excellence',
  headline: 'Made in India,',
  headline2: 'Built for the World',
  sub: '16 state-of-the-art manufacturing units across India. From Bhopal to Tiruchirappalli, engineering excellence at every facility.',
  tag: '16 Manufacturing Units',
  tagColor: 'text-success-green bg-success-green/15 border-success-green/30'
},
{
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_17e803a4d-1765968267863.png",
  alt: 'Modern solar panel array in golden hour sunlight, rows of photovoltaic panels against bright sky, green energy landscape',
  eyebrow: 'Green Energy Future',
  headline: 'Net Zero by 2047,',
  headline2: 'Leading the Transition',
  sub: 'From Green Hydrogen to BESS and Smart Grids — BHEL is engineering India\'s clean energy future with breakthrough technologies.',
  tag: 'Harit BHEL Initiative',
  tagColor: 'text-success-green bg-success-green/15 border-success-green/30'
}];


export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActive((prev) => (prev + 1) % heroSlides.length);
        setIsTransitioning(false);
      }, 400);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (idx: number) => {
    if (idx === active) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActive(idx);
      setIsTransitioning(false);
    }, 300);
  };

  const slide = heroSlides[active];

  return (
    <section className="relative w-full min-h-[90vh] flex flex-col overflow-hidden bg-deep-navy">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src={slide.image}
          alt={slide.alt}
          fill
          priority
          className={`object-cover transition-opacity duration-700 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
          sizes="100vw" />
        
        {/* Gradient scrim — dark left, fade right */}
        <div className="absolute inset-0 hero-scrim z-10" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-deep-navy to-transparent z-10" />
        {/* Noise texture */}
        <div className="noise-overlay z-20" />
      </div>

      {/* Breadcrumb */}
      <div className="relative z-30 pt-8 px-6 lg:px-16">
        <nav className="flex items-center gap-2 text-white/50 text-sm">
          <Icon name="HomeIcon" size={14} />
          <Icon name="ChevronRightIcon" size={12} />
          <span>Industries</span>
          <Icon name="ChevronRightIcon" size={12} />
          <span className="text-white/80">{slide.eyebrow}</span>
        </nav>
      </div>

      {/* Main hero content */}
      <div className="relative z-30 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 w-full py-16 lg:py-20">
          <div className="max-w-2xl">
            {/* Eyebrow tag */}
            <div className={`animate-hero-1 tag-pill border ${slide.tagColor} mb-6`}>
              <span className="mr-2 inline-block w-1.5 h-1.5 rounded-full bg-current" />
              {slide.tag}
            </div>

            {/* Main heading */}
            <h1 className="animate-hero-2 text-hero text-white mb-2 leading-tight">
              {slide.headline}
            </h1>
            <h1 className="animate-hero-2 text-hero text-sky-blue mb-6 leading-tight">
              {slide.headline2}
            </h1>

            {/* Subtext */}
            <p className="animate-hero-3 text-white/75 text-lg leading-relaxed mb-10 max-w-xl">
              {slide.sub}
            </p>

            {/* CTAs */}
            <div className="animate-hero-4 flex flex-wrap gap-4 items-center">
              <button className="btn-primary text-base px-7 py-3.5">
                Explore Solutions
                <Icon name="ArrowRightIcon" size={18} />
              </button>
              <button className="btn-outline-white text-base px-7 py-3.5">
                <Icon name="PlayIcon" size={18} />
                Watch Overview
              </button>
            </div>

            {/* Quick stats row */}
            <div className="animate-hero-4 flex flex-wrap gap-6 mt-12 pt-8 border-t border-white/15">
              {[
              { value: '₹1,96,328 Cr', label: 'Order Book' },
              { value: '60+ Years', label: 'Engineering Legacy' },
              { value: '9,000+', label: 'Engineers' }].
              map((stat) =>
              <div key={stat.label} className="flex flex-col">
                  <span className="text-sky-blue font-bold text-xl">{stat.value}</span>
                  <span className="text-white/55 text-xs uppercase tracking-wider mt-0.5">{stat.label}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Slide controls */}
      <div className="relative z-30 pb-8 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Slide indicators */}
          <div className="flex items-center gap-3">
            {heroSlides.map((_, idx) =>
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`transition-all duration-400 rounded-full ${
              idx === active ?
              'w-8 h-2.5 bg-sky-blue' : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/60'}`
              } />

            )}
          </div>

          {/* Slide count */}
          <span className="text-white/40 text-xs font-mono">
            {String(active + 1).padStart(2, '0')} / {String(heroSlides.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>);

}