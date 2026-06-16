'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function AboutPageHero() {
  return (
    <section className="relative bg-deep-navy py-20 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-enterprise opacity-30 pointer-events-none" />
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-sky-blue/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-white/50 text-sm mb-8">
          <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
            <Icon name="HomeIcon" size={14} />
            Home
          </Link>
          <Icon name="ChevronRightIcon" size={12} />
          <span className="text-white/80">About BHEL</span>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-blue/15 border border-sky-blue/30 text-sky-blue text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-blue" />
            Maharatna Public Sector Enterprise
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            About <span className="text-sky-blue">BHEL</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-2xl">
            Bharat Heavy Electricals Limited — India's largest integrated power plant equipment manufacturer and one of the nine Maharatna public sector enterprises, powering the nation since 1964.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#about" className="btn-primary text-sm px-6 py-3">
              Company Overview
              <Icon name="ArrowDownIcon" size={16} />
            </a>
            <a href="#leadership" className="btn-outline-white text-sm px-6 py-3">
              Leadership Team
              <Icon name="UsersIcon" size={16} />
            </a>
          </div>
        </div>

        {/* Quick stats */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '1964', label: 'Established', icon: 'CalendarIcon' },
            { value: '₹28,339 Cr', label: 'Revenue FY25', icon: 'CurrencyRupeeIcon' },
            { value: '205+ GW', label: 'Power Supplied', icon: 'BoltIcon' },
            { value: '80+', label: 'Countries', icon: 'GlobeAltIcon' },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-sky-blue/15 flex items-center justify-center flex-shrink-0">
                <Icon name={s.icon as any} size={18} className="text-sky-blue" />
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-none">{s.value}</div>
                <div className="text-white/50 text-xs mt-0.5">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
