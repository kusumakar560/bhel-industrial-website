'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const haritPillars = [
{
  title: 'Net Zero by 2047',
  description: 'BHEL\'s Harit BHEL initiative targets net-zero carbon emissions by 2047 — aligned with India\'s national climate commitments under Paris Agreement and COP26.',
  icon: 'GlobeAltIcon',
  stat: '2047',
  statLabel: 'Net Zero Target',
  color: 'text-success-green',
  bg: 'bg-emerald-50'
},
{
  title: 'GreenCo Certified Units',
  description: '7 manufacturing units certified under CII\'s GreenCo rating system at Gold, Silver, and Bronze levels — recognizing resource efficiency and environmental performance.',
  icon: 'StarIcon',
  stat: '7',
  statLabel: 'GreenCo Units',
  color: 'text-sky-blue',
  bg: 'bg-sky-50'
},
{
  title: 'Zero Effluent Discharge',
  description: '21 Effluent Treatment Plants and 19 Sewage Treatment Plants ensure zero liquid discharge at manufacturing facilities — protecting India\'s water resources.',
  icon: 'BeakerIcon',
  stat: '21',
  statLabel: 'ETPs Operating',
  color: 'text-tech-cyan',
  bg: 'bg-cyan-50'
},
{
  title: 'Rainwater Harvesting',
  description: '140+ rainwater harvesting systems across BHEL townships and manufacturing units — conserving millions of litres annually in water-stressed regions.',
  icon: 'CloudIcon',
  stat: '140+',
  statLabel: 'Harvesting Systems',
  color: 'text-enterprise-blue',
  bg: 'bg-blue-50'
},
{
  title: 'Green Cover Initiative',
  description: '3,86,000+ saplings planted across BHEL campuses and project sites — contributing to India\'s national afforestation goals and carbon sequestration.',
  icon: 'SparklesIcon',
  stat: '3,86,000+',
  statLabel: 'Saplings Planted',
  color: 'text-success-green',
  bg: 'bg-emerald-50'
},
{
  title: 'Single-Use Plastic Free',
  description: 'All BHEL townships declared Single-Use Plastic Free (SUPF) zones — setting a benchmark for responsible corporate environmental stewardship in India.',
  icon: 'ShieldCheckIcon',
  stat: 'SUPF',
  statLabel: 'All Townships',
  color: 'text-violet-500',
  bg: 'bg-violet-50'
}];


export default function SustainabilitySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) {setVisible(true);observer.disconnect();}},
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="sustainability" className="py-20 bg-white overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header with image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
          <div>
            <div className="accent-bar mb-4" />
            <span className="tag-pill bg-emerald-50 border border-emerald-200 text-success-green mb-4">
              Harit BHEL
            </span>
            <h2 className="text-section-title text-deep-navy mb-4">
              Engineering a Sustainable Future
            </h2>
            <p className="text-slate-text text-base leading-relaxed mb-6">
              BHEL's Harit BHEL sustainability initiative encompasses environment, social responsibility, and governance — building a greener, more equitable India. From net-zero commitments to zero-effluent manufacturing, BHEL is setting new benchmarks for responsible industrial leadership.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-success-green font-semibold text-sm">
                <Icon name="CheckCircleIcon" size={18} variant="solid" />
                Net Zero by 2047
              </div>
              <div className="flex items-center gap-2 text-sky-blue font-semibold text-sm">
                <Icon name="CheckCircleIcon" size={18} variant="solid" />
                7 GreenCo Certified Plants
              </div>
              <div className="flex items-center gap-2 text-tech-cyan font-semibold text-sm">
                <Icon name="CheckCircleIcon" size={18} variant="solid" />
                Zero Effluent Discharge
              </div>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden h-80 shadow-enterprise-lg">
            <AppImage
              src="https://images.unsplash.com/photo-1523354462262-330d6f7be969"
              alt="Wind turbines in green field at golden hour, renewable energy landscape, sustainability and clean power"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/50 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="glass-card-dark rounded-xl p-4 border border-success-green/30">
                <div className="text-success-green font-bold text-xl mb-1">~42 MWp</div>
                <div className="text-white/80 text-sm">Solar Capacity Installed by BHEL</div>
              </div>
            </div>
          </div>
        </div>

        {/* Harit BHEL pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {haritPillars.map((pillar, i) =>
          <div
            key={pillar.title}
            className={`harit-card p-6 transition-all duration-600 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`
            }
            style={{ transitionDelay: `${i * 80}ms` }}>
            
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 ${pillar.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon name={pillar.icon as any} size={22} className={pillar.color} />
                </div>
                <div>
                  <div className={`font-bold text-2xl ${pillar.color}`}>{pillar.stat}</div>
                  <div className="text-steel-grey text-xs font-medium">{pillar.statLabel}</div>
                </div>
              </div>
              <h4 className="font-bold text-deep-navy text-base mb-2">{pillar.title}</h4>
              <p className="text-slate-text text-sm leading-relaxed">{pillar.description}</p>
            </div>
          )}
        </div>

        {/* SDG alignment */}
        <div className="mt-10 bg-gradient-to-r from-success-green/10 via-sky-blue/10 to-tech-cyan/10 rounded-2xl border border-emerald-200 p-8">
          <h3 className="font-bold text-deep-navy text-xl mb-4 flex items-center gap-2">
            <Icon name="GlobeAltIcon" size={22} className="text-success-green" />
            UN Sustainable Development Goals Alignment
          </h3>
          <p className="text-slate-text text-sm leading-relaxed max-w-3xl mb-6">
            BHEL's ESG strategy is aligned with the United Nations SDGs — particularly SDG 7 (Affordable and Clean Energy), SDG 9 (Industry, Innovation and Infrastructure), SDG 13 (Climate Action), and SDG 17 (Partnerships for the Goals). BHEL's CSR expenditure supports education, healthcare, skill development, and community welfare across all plant locations.
          </p>
          <div className="flex flex-wrap gap-3">
            {['SDG 7: Clean Energy', 'SDG 9: Innovation', 'SDG 13: Climate Action', 'SDG 11: Sustainable Cities', 'SDG 4: Quality Education', 'SDG 3: Good Health'].map((sdg) =>
            <span key={sdg} className="px-3 py-1.5 bg-white border border-emerald-200 text-success-green text-xs font-semibold rounded-full">
                {sdg}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>);

}