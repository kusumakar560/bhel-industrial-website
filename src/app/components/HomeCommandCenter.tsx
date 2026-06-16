'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

// ─── Featured Technologies ───────────────────────────────────────────────────
const featuredTechs = [
{
  icon: 'CpuChipIcon',
  title: 'AI & Automation',
  desc: 'Industrial AI systems powering smart manufacturing and predictive maintenance across BHEL facilities.',
  color: 'from-sky-blue/20 to-enterprise-blue/10',
  accent: 'text-enterprise-blue',
  href: '/technologies'
},
{
  icon: 'BeakerIcon',
  title: 'Green Hydrogen',
  desc: 'Indigenous electrolyser technology for green hydrogen production — a cornerstone of Harit BHEL.',
  color: 'from-success-green/15 to-emerald-50',
  accent: 'text-success-green',
  href: '/technologies#hydrogen'
},
{
  icon: 'Square3Stack3DIcon',
  title: 'Digital Twin',
  desc: 'Virtual plant simulation enabling real-time monitoring, diagnostics, and performance optimization.',
  color: 'from-violet-100/60 to-purple-50',
  accent: 'text-violet-600',
  href: '/technologies#twin'
},
{
  icon: 'BoltIcon',
  title: 'Smart Grid',
  desc: 'Intelligent power distribution networks integrating renewables with advanced grid management.',
  color: 'from-amber-50 to-yellow-50',
  accent: 'text-amber-600',
  href: '/technologies#grid'
}];


// ─── Featured Projects ────────────────────────────────────────────────────────
const featuredProjects = [
{
  image: "https://images.unsplash.com/photo-1632963206438-5da6a50d7868",
  alt: 'Large thermal power plant with cooling towers at sunset reflecting in water',
  title: 'Yadadri Thermal Power Station',
  subtitle: '5×800 MW Supercritical',
  tag: 'Thermal',
  tagColor: 'bg-orange-100 text-orange-700',
  stat: '4,000 MW',
  statLabel: 'Total Capacity',
  href: '/projects'
},
{
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_11fab617a-1768823201620.png",
  alt: 'Large solar farm with rows of photovoltaic panels in a sunny landscape',
  title: 'Rajasthan Solar Complex',
  subtitle: 'Grid-Scale Photovoltaic',
  tag: 'Renewable',
  tagColor: 'bg-green-100 text-green-700',
  stat: '1,000 MW',
  statLabel: 'Solar Capacity',
  href: '/projects#renewable'
},
{
  image: "https://images.unsplash.com/photo-1708955758103-cb297b1aa2fc",
  alt: 'Modern electric locomotive on railway tracks in an industrial setting',
  title: 'WAP-7 Electric Locomotives',
  subtitle: 'Indian Railways Fleet',
  tag: 'Rail Systems',
  tagColor: 'bg-blue-100 text-blue-700',
  stat: '850+',
  statLabel: 'Locos Supplied',
  href: '/projects#rail'
}];


// ─── Latest Updates ───────────────────────────────────────────────────────────
const latestUpdates = [
{
  date: 'Jun 2025',
  category: 'Order Win',
  title: 'BHEL secures ₹12,000 Cr order for 2×800 MW supercritical units in Odisha',
  href: '/about#news'
},
{
  date: 'May 2025',
  category: 'Technology',
  title: 'BHEL commissions India\'s first 100 kW green hydrogen electrolyser at Hyderabad R&D center',
  href: '/technologies#hydrogen'
},
{
  date: 'Apr 2025',
  category: 'Financial',
  title: 'BHEL reports FY25 revenue of ₹28,339 Cr with 19% growth; order book at all-time high ₹1.96 lakh Cr',
  href: '/about#investors'
},
{
  date: 'Mar 2025',
  category: 'Defence',
  title: 'BHEL delivers advanced radar systems to Indian Navy under strategic defence partnership',
  href: '/projects#defence'
}];


// ─── Quick Navigation Cards ───────────────────────────────────────────────────
const quickNavCards = [
{
  icon: 'BuildingOffice2Icon',
  title: 'About BHEL',
  desc: 'History, leadership & achievements',
  href: '/about',
  color: 'from-sky-blue to-enterprise-blue',
  bg: 'bg-sky-50'
},
{
  icon: 'WrenchScrewdriverIcon',
  title: 'Projects',
  desc: 'Thermal, renewable, defence & rail',
  href: '/projects',
  color: 'from-orange-400 to-red-500',
  bg: 'bg-orange-50'
},
{
  icon: 'CpuChipIcon',
  title: 'Technologies',
  desc: 'AI, hydrogen, digital twin & more',
  href: '/technologies',
  color: 'from-violet-500 to-purple-600',
  bg: 'bg-violet-50'
},
{
  icon: 'ChartBarIcon',
  title: 'Investors',
  desc: 'Reports, governance & ESG',
  href: '/about#investors',
  color: 'from-success-green to-emerald-600',
  bg: 'bg-emerald-50'
},
{
  icon: 'LightBulbIcon',
  title: 'Research & R&D',
  desc: '5,942+ patents, 6 R&D centers',
  href: '/about#research',
  color: 'from-amber-400 to-orange-500',
  bg: 'bg-amber-50'
},
{
  icon: 'BriefcaseIcon',
  title: 'Careers',
  desc: 'Join India\'s engineering giant',
  href: 'https://careers.bhel.in',
  color: 'from-tech-cyan to-sky-blue',
  bg: 'bg-cyan-50',
  external: true
}];


function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {if (e.isIntersecting) {setVisible(true);obs.disconnect();}}, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

export default function HomeCommandCenter() {
  const techView = useInView();
  const projView = useInView();
  const updateView = useInView();
  const navView = useInView();

  return (
    <>
      {/* ── Featured Technologies ── */}
      <section className="py-20 bg-white overflow-hidden" ref={techView.ref}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12">
            <div>
              <div className="accent-bar mb-4" />
              <h2 className="text-section-title text-deep-navy mb-3">Featured Technologies</h2>
              <p className="text-slate-text text-lg max-w-xl leading-relaxed">
                Pioneering next-generation engineering solutions for a sustainable future.
              </p>
            </div>
            <Link href="/technologies" className="flex items-center gap-2 text-enterprise-blue font-semibold text-sm hover:gap-3 transition-all flex-shrink-0">
              Explore All Technologies
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredTechs.map((tech, i) =>
            <Link
              key={tech.title}
              href={tech.href}
              className={`group relative p-6 rounded-2xl bg-gradient-to-br ${tech.color} border border-silver/60 hover:shadow-enterprise hover:-translate-y-1 transition-all duration-300`}
              style={{ transitionDelay: techView.visible ? `${i * 80}ms` : '0ms' }}>
              
                <div className={`w-11 h-11 rounded-xl bg-white/80 flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform`}>
                  <Icon name={tech.icon as any} size={22} className={tech.accent} />
                </div>
                <h3 className="text-deep-navy font-bold text-base mb-2">{tech.title}</h3>
                <p className="text-slate-text text-sm leading-relaxed">{tech.desc}</p>
                <div className={`flex items-center gap-1 mt-4 ${tech.accent} text-xs font-semibold`}>
                  Learn More <Icon name="ArrowRightIcon" size={13} />
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Featured Projects ── */}
      <section className="py-20 bg-off-white overflow-hidden" ref={projView.ref}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12">
            <div>
              <div className="accent-bar mb-4" />
              <h2 className="text-section-title text-deep-navy mb-3">Featured Projects</h2>
              <p className="text-slate-text text-lg max-w-xl leading-relaxed">
                Landmark engineering achievements powering India and the world.
              </p>
            </div>
            <Link href="/projects" className="flex items-center gap-2 text-enterprise-blue font-semibold text-sm hover:gap-3 transition-all flex-shrink-0">
              View All Projects
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((proj, i) =>
            <div
              key={proj.title}
              className="group bg-white rounded-2xl overflow-hidden border border-silver/60 hover:shadow-enterprise hover:-translate-y-1 transition-all duration-300"
              style={{ transitionDelay: projView.visible ? `${i * 100}ms` : '0ms' }}>
              
                <div className="relative h-48 overflow-hidden">
                  <AppImage
                  src={proj.image}
                  alt={proj.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 to-transparent" />
                  <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${proj.tagColor}`}>
                    {proj.tag}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-deep-navy font-bold text-base mb-1">{proj.title}</h3>
                  <p className="text-steel-grey text-sm mb-4">{proj.subtitle}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-enterprise-blue font-bold text-lg">{proj.stat}</div>
                      <div className="text-steel-grey text-xs">{proj.statLabel}</div>
                    </div>
                    <Link
                    href={proj.href}
                    className="flex items-center gap-1.5 text-enterprise-blue text-sm font-semibold hover:gap-2.5 transition-all">
                    
                      Explore Project
                      <Icon name="ArrowRightIcon" size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── India Map Preview + Latest Updates ── */}
      <section className="py-20 bg-white overflow-hidden" ref={updateView.ref}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* India Map Preview */}
            <div className="lg:col-span-2">
              <div className="accent-bar mb-4" />
              <h2 className="text-section-title text-deep-navy mb-3">Pan-India Presence</h2>
              <p className="text-slate-text text-base leading-relaxed mb-6">
                16 manufacturing units, 150+ project sites, and service centers spanning every state of India.
              </p>
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-ice-blue to-sky-blue/20 border border-sky-blue/20 p-6 flex flex-col items-center">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_180d2330f-1766942073248.png"
                  alt="Map of India showing BHEL manufacturing units and project sites across all states"
                  width={280}
                  height={320}
                  className="object-contain opacity-90" />
                
                <div className="mt-4 grid grid-cols-3 gap-3 w-full">
                  {[
                  { value: '16', label: 'Mfg Units' },
                  { value: '150+', label: 'Project Sites' },
                  { value: '28', label: 'States' }].
                  map((s) =>
                  <div key={s.label} className="bg-white/80 rounded-xl p-3 text-center shadow-sm">
                      <div className="text-enterprise-blue font-bold text-lg">{s.value}</div>
                      <div className="text-slate-text text-xs">{s.label}</div>
                    </div>
                  )}
                </div>
                <Link
                  href="/about#manufacturing"
                  className="mt-4 flex items-center gap-2 text-enterprise-blue text-sm font-semibold hover:gap-3 transition-all">
                  
                  View All Locations
                  <Icon name="ArrowRightIcon" size={14} />
                </Link>
              </div>
            </div>

            {/* Latest Updates */}
            <div className="lg:col-span-3">
              <div className="accent-bar mb-4" />
              <h2 className="text-section-title text-deep-navy mb-3">Latest Updates</h2>
              <p className="text-slate-text text-base leading-relaxed mb-6">
                Stay informed with the latest news, orders, and milestones from BHEL.
              </p>
              <div className="space-y-4">
                {latestUpdates.map((update, i) =>
                <Link
                  key={i}
                  href={update.href}
                  className="group flex gap-4 p-4 rounded-xl border border-silver/60 hover:border-sky-blue/40 hover:bg-ice-blue/30 transition-all duration-200">
                  
                    <div className="flex-shrink-0 text-right min-w-[60px]">
                      <div className="text-xs font-bold text-enterprise-blue">{update.date}</div>
                      <div className="text-xs text-steel-grey mt-0.5">{update.category}</div>
                    </div>
                    <div className="w-px bg-silver flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-deep-navy text-sm font-medium leading-relaxed group-hover:text-enterprise-blue transition-colors">
                        {update.title}
                      </p>
                    </div>
                    <Icon name="ArrowRightIcon" size={16} className="text-steel-grey group-hover:text-enterprise-blue flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-all" />
                  </Link>
                )}
              </div>
              <Link
                href="/about#news"
                className="mt-5 flex items-center gap-2 text-enterprise-blue text-sm font-semibold hover:gap-3 transition-all">
                
                View All News
                <Icon name="ArrowRightIcon" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quick Navigation Cards ── */}
      <section className="py-20 bg-deep-navy overflow-hidden" ref={navView.ref}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="accent-bar mx-auto mb-4" />
            <h2 className="text-section-title text-white mb-3">Where Would You Like to Explore?</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
              Navigate to any section of the BHEL enterprise platform.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {quickNavCards.map((card, i) =>
            <Link
              key={card.title}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noopener noreferrer' : undefined}
              className="group flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/25 hover:-translate-y-1 transition-all duration-300"
              style={{ transitionDelay: navView.visible ? `${i * 70}ms` : '0ms' }}>
              
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg`}>
                  <Icon name={card.icon as any} size={22} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-base mb-1">{card.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{card.desc}</p>
                </div>
                <Icon name="ArrowRightIcon" size={18} className="text-white/30 group-hover:text-sky-blue group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </>);

}