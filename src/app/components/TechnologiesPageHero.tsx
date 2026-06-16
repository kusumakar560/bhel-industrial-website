'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function TechnologiesPageHero() {
  return (
    <section className="relative bg-deep-navy py-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid-enterprise opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 w-[600px] h-[300px] bg-sky-blue/8 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <nav className="flex items-center gap-2 text-white/50 text-sm mb-8">
          <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
            <Icon name="HomeIcon" size={14} />
            Home
          </Link>
          <Icon name="ChevronRightIcon" size={12} />
          <span className="text-white/80">Technologies</span>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            Future-Ready Engineering
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Advanced <span className="text-sky-blue">Technologies</span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-2xl">
            BHEL is at the forefront of next-generation engineering — from AI-powered industrial systems and green hydrogen to digital twins and smart grids, pioneering India's technological future.
          </p>
          <div className="flex flex-wrap gap-3">
            {['AI Systems', 'Green Hydrogen', 'Digital Twin', 'Smart Grid', 'Industry 5.0'].map((tech) => (
              <a
                key={tech}
                href={`#${tech.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium hover:bg-white/20 hover:text-white transition-all"
              >
                {tech}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '5,942+', label: 'Patents Filed', icon: 'DocumentTextIcon' },
            { value: '6', label: 'R&D Centers', icon: 'BeakerIcon' },
            { value: '100 kW', label: 'H₂ Electrolyser', icon: 'SparklesIcon' },
            { value: '2047', label: 'Net Zero Target', icon: 'LeafIcon' },
          ].map((s) => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-violet-500/15 flex items-center justify-center flex-shrink-0">
                <Icon name={s.icon as any} size={18} className="text-violet-300" />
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
