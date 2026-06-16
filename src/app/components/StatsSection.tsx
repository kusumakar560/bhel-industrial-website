'use client';

import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface StatItem {
  value: number;
  suffix: string;
  prefix: string;
  label: string;
  sublabel: string;
  icon: string;
  color: string;
  bgColor: string;
}

const stats: StatItem[] = [
  {
    value: 28339,
    suffix: ' Cr',
    prefix: '₹',
    label: 'Revenue FY25',
    sublabel: '19% growth over previous year',
    icon: 'CurrencyRupeeIcon',
    color: 'text-enterprise-blue',
    bgColor: 'bg-blue-50',
  },
  {
    value: 196328,
    suffix: ' Cr',
    prefix: '₹',
    label: 'Outstanding Order Book',
    sublabel: 'Highest ever in BHEL history',
    icon: 'ClipboardDocumentListIcon',
    color: 'text-success-green',
    bgColor: 'bg-emerald-50',
  },
  {
    value: 205,
    suffix: '+ GW',
    prefix: '',
    label: 'Power Equipment Supplied',
    sublabel: 'In India and abroad',
    icon: 'BoltIcon',
    color: 'text-sky-blue',
    bgColor: 'bg-sky-50',
  },
  {
    value: 5942,
    suffix: '+',
    prefix: '',
    label: 'Cumulative Patents Filed',
    sublabel: '506 new filings in FY25',
    icon: 'LightBulbIcon',
    color: 'text-amber-500',
    bgColor: 'bg-amber-50',
  },
  {
    value: 16,
    suffix: '',
    prefix: '',
    label: 'Manufacturing Units',
    sublabel: 'Across India',
    icon: 'BuildingOffice2Icon',
    color: 'text-violet-500',
    bgColor: 'bg-violet-50',
  },
  {
    value: 9000,
    suffix: '+',
    prefix: '',
    label: 'Engineers',
    sublabel: 'World-class engineering talent',
    icon: 'UsersIcon',
    color: 'text-tech-cyan',
    bgColor: 'bg-cyan-50',
  },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const startVal = 0;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(startVal + eased * (target - startVal)));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

function StatCard({ stat, index, visible }: { stat: StatItem; index: number; visible: boolean }) {
  const count = useCountUp(stat.value, 2200 + index * 100, visible);

  const displayValue = visible
    ? `${stat.prefix}${count.toLocaleString('en-IN')}${stat.suffix}`
    : `${stat.prefix}0${stat.suffix}`;

  return (
    <div
      className="stat-card p-6 lg:p-7 flex flex-col gap-4 opacity-100"
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
          <Icon name={stat.icon as any} size={22} className={stat.color} variant="solid" />
        </div>
        <span className={`text-xs font-semibold uppercase tracking-wider ${stat.color} opacity-70`}>
          FY 2024-25
        </span>
      </div>

      <div>
        <div className={`text-3xl lg:text-4xl font-800 ${stat.color} leading-none mb-1`}
          style={{ fontWeight: 800 }}>
          {displayValue}
        </div>
        <div className="text-deep-navy font-600 text-base mt-2" style={{ fontWeight: 600 }}>
          {stat.label}
        </div>
        <div className="text-steel-grey text-sm mt-1">
          {stat.sublabel}
        </div>
      </div>

      <div className="h-1 rounded-full overflow-hidden bg-silver">
        <div
          className={`h-full rounded-full bg-gradient-to-r from-sky-blue to-tech-cyan transition-all duration-1000`}
          style={{ width: visible ? '100%' : '0%', transitionDelay: `${index * 80 + 600}ms` }}
        />
      </div>
    </div>
  );
}

export default function StatsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" className="py-20 bg-off-white relative overflow-hidden" ref={ref}>
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-enterprise pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="accent-bar mx-auto mb-4" />
          <h2 className="text-section-title text-deep-navy mb-4">
            BHEL at a Glance
          </h2>
          <p className="text-slate-text text-lg max-w-2xl mx-auto leading-relaxed">
            Six decades of engineering excellence reflected in numbers — India's most trusted
            power sector enterprise delivering consistent, measurable impact.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} visible={visible} />
          ))}
        </div>

        {/* Additional row of highlights */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '56%', label: 'Nuclear Market Share', color: 'text-violet-600' },
            { value: '8.1 GW', label: 'Capacity Commissioned FY25', color: 'text-sky-blue' },
            { value: '850+', label: 'Locomotives Supplied', color: 'text-enterprise-blue' },
            { value: '7,95,000+ MVA', label: 'Transmission Equipment', color: 'text-success-green' },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-xl border border-silver p-5 text-center shadow-enterprise">
              <div className={`text-2xl font-bold ${item.color} mb-1`}>{item.value}</div>
              <div className="text-slate-text text-sm">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}