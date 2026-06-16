'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const technologies = [
{
  id: 'ai-systems',
  icon: 'CpuChipIcon',
  title: 'AI & Industrial Automation',
  tag: 'Artificial Intelligence',
  tagColor: 'bg-blue-100 text-blue-700',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c664df7a-1772677693202.png",
  alt: 'Advanced circuit board with glowing blue components representing AI technology',
  description: 'BHEL is deploying AI-powered systems across its manufacturing facilities and power plants. Machine learning algorithms enable predictive maintenance, reducing unplanned downtime by up to 40%. Computer vision systems perform real-time quality inspection on turbine blades and boiler components with micron-level precision.',
  highlights: [
  'Predictive maintenance reducing downtime by 40%',
  'Computer vision quality inspection systems',
  'AI-driven energy optimization in power plants',
  'Digital command centers with real-time analytics'],

  stat: '40%', statLabel: 'Downtime Reduction'
},
{
  id: 'hydrogen',
  icon: 'BeakerIcon',
  title: 'Green Hydrogen Technology',
  tag: 'Clean Energy',
  tagColor: 'bg-green-100 text-green-700',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e1539495-1781383792203.png",
  alt: 'Scientists in a laboratory working with hydrogen fuel cell technology',
  description: 'Under the Harit BHEL initiative, BHEL has commissioned India\'s first 100 kW Proton Exchange Membrane (PEM) electrolyser at its Hyderabad R&D center. The technology produces green hydrogen using renewable electricity, with zero carbon emissions. BHEL is scaling up to MW-class electrolysers for industrial applications.',
  highlights: [
  '100 kW PEM electrolyser commissioned',
  'Zero-carbon hydrogen production',
  'Fuel cell systems for stationary power',
  'Hydrogen storage & compression systems'],

  stat: '100 kW', statLabel: 'Electrolyser Capacity'
},
{
  id: 'digital-twin',
  icon: 'Square3Stack3DIcon',
  title: 'Digital Twin Systems',
  tag: 'Digital Engineering',
  tagColor: 'bg-violet-100 text-violet-700',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_128ce3047-1776874163464.png",
  alt: 'Engineer working with digital twin visualization on a computer screen',
  description: 'BHEL\'s Digital Twin platform creates virtual replicas of physical power plants, enabling real-time simulation, performance monitoring, and predictive analytics. Engineers can test operational scenarios, optimize performance parameters, and identify potential failures before they occur — all in a risk-free virtual environment.',
  highlights: [
  'Real-time plant performance simulation',
  'Predictive failure analysis',
  'Remote monitoring & diagnostics',
  'Lifecycle optimization for turbines & boilers'],

  stat: '30%', statLabel: 'Efficiency Gain'
},
{
  id: 'smart-grid',
  icon: 'BoltIcon',
  title: 'Smart Grid Technology',
  tag: 'Power Systems',
  tagColor: 'bg-amber-100 text-amber-700',
  image: "https://images.unsplash.com/photo-1606982720536-3a011c5156f5",
  alt: 'Power transmission towers and smart grid infrastructure at dusk',
  description: 'BHEL\'s Smart Grid solutions integrate advanced metering infrastructure, SCADA systems, and energy storage to create intelligent power distribution networks. These systems enable seamless integration of renewable energy sources, demand response management, and real-time grid stability monitoring across India\'s national grid.',
  highlights: [
  'Advanced Metering Infrastructure (AMI)',
  'SCADA & energy management systems',
  'Battery Energy Storage Systems (BESS)',
  'Renewable energy grid integration'],

  stat: '7,95,000+ MVA', statLabel: 'Transmission Equipment'
},
{
  id: 'industry5',
  icon: 'SparklesIcon',
  title: 'Industry 5.0 Manufacturing',
  tag: 'Smart Manufacturing',
  tagColor: 'bg-cyan-100 text-cyan-700',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_137c3a868-1769200761642.png",
  alt: 'Modern smart manufacturing facility with robotic arms and human workers collaborating',
  description: 'BHEL\'s Industry 5.0 vision places human expertise at the center of advanced manufacturing. Collaborative robots (cobots) work alongside skilled engineers, augmented reality systems guide complex assembly processes, and IoT sensors create fully connected factory ecosystems. This human-centric approach ensures both precision and creativity in manufacturing.',
  highlights: [
  'Collaborative robotics (cobots)',
  'Augmented reality assembly guidance',
  'IoT-connected factory ecosystems',
  'Human-machine collaboration platforms'],

  stat: '16', statLabel: 'Smart Factories'
}];


function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {if (e.isIntersecting) {setVisible(true);obs.disconnect();}}, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

export default function TechnologiesContent() {
  const view = useInView();

  return (
    <section className="py-20 bg-off-white" ref={view.ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="accent-bar mx-auto mb-4" />
          <h2 className="text-section-title text-deep-navy mb-4">Technology Portfolio</h2>
          <p className="text-slate-text text-lg max-w-2xl mx-auto leading-relaxed">
            Pioneering next-generation engineering solutions across energy, manufacturing, and digital systems.
          </p>
        </div>

        <div className="space-y-8">
          {technologies.map((tech, i) =>
          <div
            key={tech.id}
            id={tech.id}
            className={`group bg-white rounded-2xl border border-silver/60 overflow-hidden hover:shadow-enterprise transition-all duration-300 ${
            view.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`
            }
            style={{ transitionDelay: `${i * 100}ms`, transition: 'all 0.5s ease' }}>
            
              <div className={`grid grid-cols-1 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Image */}
                <div className={`relative h-64 lg:h-auto min-h-[280px] overflow-hidden ${i % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <AppImage
                  src={tech.image}
                  alt={tech.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 50vw" />
                
                  <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/40 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
                      <Icon name={tech.icon as any} size={24} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-8 lg:p-10 flex flex-col justify-center ${i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <span className={`inline-flex w-fit px-2.5 py-1 rounded-full text-xs font-semibold mb-4 ${tech.tagColor}`}>
                    {tech.tag}
                  </span>
                  <h3 className="text-deep-navy font-bold text-2xl mb-4">{tech.title}</h3>
                  <p className="text-slate-text text-base leading-relaxed mb-6">{tech.description}</p>

                  <ul className="space-y-2 mb-6">
                    {tech.highlights.map((h) =>
                  <li key={h} className="flex items-start gap-2.5 text-sm text-slate-text">
                        <Icon name="CheckCircleIcon" size={16} className="text-success-green flex-shrink-0 mt-0.5" />
                        {h}
                      </li>
                  )}
                  </ul>

                  <div className="flex items-center justify-between pt-5 border-t border-silver">
                    <div>
                      <div className="text-enterprise-blue font-bold text-xl">{tech.stat}</div>
                      <div className="text-steel-grey text-xs">{tech.statLabel}</div>
                    </div>
                    <Link
                    href="/about#research"
                    className="flex items-center gap-2 text-enterprise-blue text-sm font-semibold hover:gap-3 transition-all">
                    
                      Learn More
                      <Icon name="ArrowRightIcon" size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}