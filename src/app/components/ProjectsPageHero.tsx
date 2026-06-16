'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function ProjectsPageHero() {
  return (
    <section className="relative bg-deep-navy py-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid-enterprise opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <nav className="flex items-center gap-2 text-white/50 text-sm mb-8">
          <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
            <Icon name="HomeIcon" size={14} />
            Home
          </Link>
          <Icon name="ChevronRightIcon" size={12} />
          <span className="text-white/80">Projects</span>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
            Mega Projects Portfolio
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Engineering <span className="text-sky-blue">Projects</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-2xl">
            From supercritical thermal plants to renewable energy systems, defence equipment, and rail infrastructure — BHEL's project portfolio spans every critical sector of the Indian economy.
          </p>
          <div className="flex flex-wrap gap-4">
            {['Thermal', 'Renewable', 'Defence', 'Rail Systems', 'Infrastructure'].map((cat) => (
              <a
                key={cat}
                href={`#${cat.toLowerCase().replace(' ', '-')}`}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium hover:bg-white/20 hover:text-white transition-all"
              >
                {cat}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '205+ GW', label: 'Power Equipment', icon: 'BoltIcon' },
            { value: '850+', label: 'Locomotives', icon: 'TruckIcon' },
            { value: '80+', label: 'Countries', icon: 'GlobeAltIcon' },
            { value: '₹1.96L Cr', label: 'Order Book', icon: 'ClipboardDocumentListIcon' },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500/15 flex items-center justify-center flex-shrink-0">
                <Icon name={s.icon as any} size={18} className="text-orange-400" />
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
