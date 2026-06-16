'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const rdCenters = [
{
  name: 'Corporate R&D Centre',
  location: 'Hyderabad',
  focus: 'Advanced materials, power electronics, simulation & digital twin systems',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19c8cae55-1772360245080.png",
  alt: 'Modern research laboratory with scientists working on advanced equipment, clean room environment, white coats'
},
{
  name: 'Electronics Division',
  location: 'Bengaluru',
  focus: 'Power electronics, traction drives, defence electronics, radar systems',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ffacdfa9-1768556518494.png",
  alt: 'Electronic circuit board manufacturing, precision electronics assembly, semiconductor components'
},
{
  name: 'Solar Business Division',
  location: 'Bengaluru',
  focus: 'Photovoltaic technology, BESS integration, solar-hybrid systems',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19c20cf3b-1768115942161.png",
  alt: 'Solar panel research facility with engineers testing photovoltaic modules outdoors, bright sunshine'
}];


const innovations = [
{
  title: 'BCL800 Compressor Internals',
  category: 'Oil & Gas',
  description: 'Developed BCL800 series compressor internals with anti-surge controller for compressor packages — critical import substitution for oil and gas sector.',
  icon: 'CogIcon',
  color: 'text-sky-blue',
  bg: 'bg-sky-50'
},
{
  title: 'Digital Twin Systems',
  category: 'Industry 5.0',
  description: 'Advanced digital twin systems for power plant operations — real-time simulation of thermal units for predictive maintenance and performance optimization.',
  icon: 'CpuChipIcon',
  color: 'text-tech-cyan',
  bg: 'bg-cyan-50'
},
{
  title: '1600 kW Flameproof Motor',
  category: 'Electrical Equipment',
  description: 'Developed 1600 kW, 6.6 kV, 2-pole flameproof motor for hazardous area applications — a significant import substitution product.',
  icon: 'BoltIcon',
  color: 'text-amber-500',
  bg: 'bg-amber-50'
},
{
  title: 'Methanol Gas Turbine',
  category: 'Clean Fuel',
  description: 'Methanol firing demonstrated in Gas Turbine at Kayamkulam CCPP — pioneering clean fuel transition for existing gas turbine fleet.',
  icon: 'FireIcon',
  color: 'text-success-green',
  bg: 'bg-emerald-50'
},
{
  title: 'Green Hydrogen Electrolyzer',
  category: 'Hydrogen Economy',
  description: 'Indigenous PEM electrolyzer development for green hydrogen production — enabling India\'s National Green Hydrogen Mission.',
  icon: 'BeakerIcon',
  color: 'text-violet-500',
  bg: 'bg-violet-50'
},
{
  title: 'BESS Grid Storage',
  category: 'Energy Storage',
  description: 'Battery Energy Storage Systems for grid-scale applications — integrating renewable energy with dispatchable storage solutions.',
  icon: 'BatteryHalfIcon',
  color: 'text-enterprise-blue',
  bg: 'bg-blue-50'
}];


export default function ResearchSection() {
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
    <section id="research" className="py-20 bg-off-white overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <div className="accent-bar mb-4" />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <h2 className="text-section-title text-deep-navy mb-3">Research & Innovation</h2>
              <p className="text-slate-text text-lg max-w-xl leading-relaxed">
                ~2.3% of revenue invested in R&D annually. 5,942 cumulative patents filed. India's engineering intelligence, home-grown.
              </p>
            </div>
          </div>
        </div>

        {/* R&D Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
          { value: '5,942+', label: 'Cumulative Patents', icon: 'DocumentCheckIcon', color: 'text-enterprise-blue' },
          { value: '506', label: 'New Filings FY25', icon: 'DocumentPlusIcon', color: 'text-sky-blue' },
          { value: '~2.3%', label: 'R&D Investment', icon: 'ChartBarIcon', color: 'text-success-green' },
          { value: '3', label: 'R&D Centres', icon: 'BuildingLibraryIcon', color: 'text-tech-cyan' }].
          map((item) =>
          <div key={item.label} className="stat-card p-5 flex items-center gap-4">
              <div className="w-10 h-10 bg-ice-blue rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name={item.icon as any} size={20} className={item.color} />
              </div>
              <div>
                <div className={`font-bold text-xl ${item.color}`}>{item.value}</div>
                <div className="text-steel-grey text-xs">{item.label}</div>
              </div>
            </div>
          )}
        </div>

        {/* R&D Centres */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {rdCenters.map((center) =>
          <div key={center.name} className="rnd-card p-0 overflow-hidden group">
              <div className="relative h-44 overflow-hidden">
                <AppImage
                src={center.image}
                alt={center.alt}
                fill
                className="object-cover project-img"
                sizes="(max-width: 768px) 100vw, 33vw" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 to-deep-navy/30" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-xs text-sky-blue font-semibold uppercase tracking-wider">{center.location}</span>
                </div>
              </div>
              <div className="p-5">
                <h4 className="text-white font-bold text-base mb-2">{center.name}</h4>
                <p className="text-steel-grey text-sm leading-relaxed">{center.focus}</p>
              </div>
            </div>
          )}
        </div>

        {/* Innovation Cards */}
        <h3 className="font-bold text-deep-navy text-xl mb-6 flex items-center gap-2">
          <Icon name="LightBulbIcon" size={20} className="text-sky-blue" variant="solid" />
          Recent Technology Developments
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {innovations.map((item, i) =>
          <div
            key={item.title}
            className={`achievement-card p-6 transition-all duration-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`
            }
            style={{ transitionDelay: `${i * 80}ms` }}>
            
              <div className={`w-10 h-10 ${item.bg} rounded-lg flex items-center justify-center mb-4`}>
                <Icon name={item.icon as any} size={20} className={item.color} />
              </div>
              <span className={`text-xs font-bold uppercase tracking-wider ${item.color} mb-2 block`}>{item.category}</span>
              <h4 className="font-bold text-deep-navy text-base mb-2">{item.title}</h4>
              <p className="text-slate-text text-sm leading-relaxed">{item.description}</p>
            </div>
          )}
        </div>

        {/* Future Technologies banner */}
        <div className="mt-12 bg-deep-navy rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <span className="tag-pill bg-sky-blue/15 border border-sky-blue/30 text-sky-blue mb-4 self-start">
                Industry 5.0 & Beyond
              </span>
              <h3 className="text-white font-bold text-2xl lg:text-3xl mb-4 leading-tight">
                Future Technologies Roadmap
              </h3>
              <p className="text-steel-grey text-base leading-relaxed mb-6">
                BHEL's technology roadmap aligns with India's national missions — Digital India, Make in India, Atma Nirbhar Bharat, and PM Gati Shakti. Smart manufacturing with AI, digital twins, and IoT is transforming every production unit. Green Hydrogen, Advanced BESS, and Smart Grid technologies represent BHEL's next growth frontier.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {['AI-Powered Manufacturing', 'Digital Twin Systems', 'Smart Grid Technology', 'Green Hydrogen', 'Advanced BESS', 'Carbon Neutral by 2047'].map((tech) =>
                <div key={tech} className="flex items-center gap-2 text-white/70 text-sm">
                    <Icon name="CheckCircleIcon" size={14} className="text-sky-blue flex-shrink-0" variant="solid" />
                    {tech}
                  </div>
                )}
              </div>
            </div>
            <div className="relative h-64 lg:h-auto min-h-[280px]">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1a347c19e-1769695682320.png"
                alt="Advanced technology research lab with glowing electronic components and circuit boards, futuristic engineering"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw" />
              
              <div className="absolute inset-0 bg-gradient-to-r from-deep-navy via-deep-navy/60 to-transparent lg:bg-gradient-to-l" />
            </div>
          </div>
        </div>
      </div>
    </section>);

}