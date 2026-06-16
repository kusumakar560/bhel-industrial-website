'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const segments = [
{
  id: 'power',
  title: 'Power Generation',
  subtitle: 'Thermal · Hydro · Gas · Nuclear · Solar',
  description: 'BHEL is the undisputed leader in India\'s power generation sector, supplying over 205 GW of installed capacity. From 800 MW supercritical coal-fired units to 700 MW nuclear steam generators for NPCIL, BHEL\'s power equipment forms the backbone of India\'s electricity grid. With 56% nuclear and 46% hydro domestic market share, BHEL\'s engineering footprint spans every generation technology.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e6d5df1e-1766474945356.png",
  alt: 'Large thermal power plant with multiple cooling towers at dusk, industrial silhouette, dramatic sky',
  stats: [
  { value: '205+ GW', label: 'Installed' },
  { value: '56%', label: 'Nuclear Share' },
  { value: '1,000+', label: 'Utility Sets' }],

  color: 'border-sky-blue',
  accentColor: 'text-sky-blue',
  bgLight: 'bg-sky-50',
  tag: 'Core Business'
},
{
  id: 'transmission',
  title: 'Transmission Systems',
  subtitle: 'Transformers · Switchgear · HVDC · Substations',
  description: 'BHEL\'s Transmission Business Group is a comprehensive provider of high-voltage transmission solutions. With 7,95,000+ MVA of transformer capacity supplied, BHEL manufactures EHV transformers up to 1200 kV, gas-insulated switchgear, and is executing India\'s first ±800 kV 6,000 MW HVDC bipole link between Khavda (Gujarat) and Nagpur — a landmark in India\'s grid modernization.',
  image: "https://images.unsplash.com/photo-1681495628672-da5aabffff87",
  alt: 'High voltage electrical substation with large transformers and power transmission lines against clear sky',
  stats: [
  { value: '7,95,000+', label: 'MVA Supplied' },
  { value: '1200 kV', label: 'Max Voltage Class' },
  { value: '±800 kV', label: 'HVDC Capability' }],

  color: 'border-tech-cyan',
  accentColor: 'text-tech-cyan',
  bgLight: 'bg-cyan-50',
  tag: 'Grid Infrastructure'
},
{
  id: 'transportation',
  title: 'Transportation',
  subtitle: 'Locomotives · EMU Rakes · Traction Electrics',
  description: 'BHEL has supplied 850+ electric locomotives and traction systems powering India\'s railways. The Electronics Division in Bengaluru manufactures IGBT-based propulsion systems, traction converters, and drives. BHEL recently supplied ICF\'s first EMU rake with BHEL propulsion and traction electrics — a milestone in railway indigenization. BHEL also manufactures metro rail traction systems and energy-efficient drives.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_122af1a17-1781364224498.png",
  alt: 'Modern electric locomotive on tracks at railway yard, powerful diesel-electric train engine, industrial transport',
  stats: [
  { value: '850+', label: 'Locos Supplied' },
  { value: 'IGBT', label: 'Propulsion Tech' },
  { value: 'Metro', label: 'Urban Rail' }],

  color: 'border-violet-500',
  accentColor: 'text-violet-600',
  bgLight: 'bg-violet-50',
  tag: 'Mobility'
},
{
  id: 'defence',
  title: 'Defence & Aerospace',
  subtitle: 'Naval · Land Systems · Strategic Electronics',
  description: 'For five decades, BHEL has been a trusted strategic supplier to India\'s Defence Forces. BHEL\'s defence portfolio includes Integrated Platform Management Systems (IPMS) for naval vessels including INS Nilgiri, radar systems, electronic warfare components, gun upgrades, and armored vehicle components. BHEL\'s Electronics Division supports DRDO and ISRO programs with specialized electronic systems.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fd54f964-1766376494569.png",
  alt: 'Naval warship at sea with electronic systems visible, military vessel in blue water, defense technology',
  stats: [
  { value: '5 Decades', label: 'Defence Supply' },
  { value: 'IPMS', label: 'Naval Systems' },
  { value: 'DRDO', label: 'Partner' }],

  color: 'border-slate-500',
  accentColor: 'text-slate-600',
  bgLight: 'bg-slate-50',
  tag: 'Strategic'
},
{
  id: 'newtechnologies',
  title: 'New Technologies',
  subtitle: 'BESS · Green Hydrogen · EV Chargers · Smart Grid',
  description: 'BHEL is aggressively entering next-generation energy markets. The Battery Energy Storage Systems (BESS) vertical develops grid-scale storage solutions. BHEL\'s Green Hydrogen program covers electrolyzers and fuel cells. The EV charging infrastructure business targets India\'s EV ecosystem. Smart Grid solutions integrate IoT and AI for grid optimization. Digital Twin and Industry 5.0 initiatives are transforming manufacturing.',
  image: "https://images.unsplash.com/photo-1608937066795-9991901e7c14",
  alt: 'Modern solar panel array with wind turbines in background, renewable energy landscape at golden hour',
  stats: [
  { value: 'BESS', label: 'Grid Storage' },
  { value: 'Green H₂', label: 'Electrolyzer' },
  { value: 'EV', label: 'Charging Infra' }],

  color: 'border-success-green',
  accentColor: 'text-success-green',
  bgLight: 'bg-emerald-50',
  tag: 'Future Ready'
}];


export default function SegmentsSection() {
  const [activeSegment, setActiveSegment] = useState('power');
  const active = segments?.find((s) => s?.id === activeSegment) || segments?.[0];

  return (
    <section id="segments" className="py-20 bg-off-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="accent-bar mb-4" />
          <h2 className="text-section-title text-deep-navy mb-3">Business Segments</h2>
          <p className="text-slate-text text-lg max-w-2xl leading-relaxed">
            A diversified engineering conglomerate serving India's most critical infrastructure sectors — from power generation to national defence.
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex flex-wrap gap-2 mb-8">
          {segments?.map((seg) =>
          <button
            key={seg?.id}
            onClick={() => setActiveSegment(seg?.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
            activeSegment === seg?.id ?
            'bg-enterprise-blue text-white shadow-enterprise' :
            'bg-white border border-silver text-slate-text hover:border-sky-blue hover:text-enterprise-blue'}`
            }>
            
              {seg?.title}
            </button>
          )}
        </div>

        {/* Active segment display */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Image side */}
          <div className={`relative rounded-2xl overflow-hidden h-80 lg:h-96 shadow-enterprise-lg border-l-4 ${active?.color}`}>
            <AppImage
              src={active?.image}
              alt={active?.alt}
              fill
              className="object-cover project-img"
              sizes="(max-width: 1024px) 100vw, 50vw" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/75 via-deep-navy/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className={`tag-pill border ${active?.color?.replace('border', 'border')} ${active?.bgLight} ${active?.accentColor} mb-3`}>
                {active?.tag}
              </span>
              <h3 className="text-white font-bold text-2xl">{active?.title}</h3>
              <p className="text-white/60 text-sm mt-1">{active?.subtitle}</p>
            </div>
          </div>

          {/* Content side */}
          <div className="flex flex-col gap-6 justify-center">
            <div>
              <h3 className="text-deep-navy font-bold text-2xl mb-3">{active?.title}</h3>
              <p className="text-slate-text leading-relaxed text-base">{active?.description}</p>
            </div>

            {/* Key stats */}
            <div className="grid grid-cols-3 gap-3">
              {active?.stats?.map((stat) =>
              <div key={stat?.label} className={`${active?.bgLight} rounded-xl p-4 text-center border border-silver`}>
                  <div className={`font-bold text-xl ${active?.accentColor}`}>{stat?.value}</div>
                  <div className="text-steel-grey text-xs mt-1">{stat?.label}</div>
                </div>
              )}
            </div>

            <button className="btn-primary self-start text-sm">
              Explore {active?.title}
              <Icon name="ArrowRightIcon" size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>);

}