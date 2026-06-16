'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const timeline = [
{ year: '1964', event: 'Bharat Heavy Electricals Limited incorporated under the Government of India.' },
{ year: '1972', event: 'Commissioning of 210 MW sets — first indigenous large thermal power equipment.' },
{ year: '1985', event: 'Crossed 10,000 MW of cumulative installed capacity in India.' },
{ year: '2000', event: 'Achieved 100,000 MW milestone in cumulative power equipment supplies.' },
{ year: '2012', event: 'Listed on BSE and NSE. Reached peak revenue of ₹49,000+ Cr.' },
{ year: '2020', event: 'Commissioned first 800 MW supercritical thermal unit indigenously.' },
{ year: '2024', event: 'Highest ever order inflow of ₹92,535 Cr. Order book crosses ₹1.96 lakh Cr.' },
{ year: '2025', event: 'Revenue ₹28,339 Cr with 19% growth. PAT ₹513 Cr. Net Zero target 2047.' }];


const manufacturingUnits = [
{ name: 'HEP Bhopal', specialty: 'Heavy Electrical Plant', state: 'Madhya Pradesh' },
{ name: 'HEEP Haridwar', specialty: 'Heavy Electrical Equipment', state: 'Uttarakhand' },
{ name: 'HPBP Trichy', specialty: 'High Pressure Boilers', state: 'Tamil Nadu' },
{ name: 'HPEP Hyderabad', specialty: 'Heavy Power Equipment', state: 'Telangana' },
{ name: 'EDN Bengaluru', specialty: 'Electronics Division', state: 'Karnataka' },
{ name: 'TP Jhansi', specialty: 'Transformer Plant', state: 'Uttar Pradesh' },
{ name: 'BAP Ranipet', specialty: 'Boiler Auxiliaries', state: 'Tamil Nadu' },
{ name: 'HPVP Vizag', specialty: 'Heavy Plates & Vessels', state: 'Andhra Pradesh' }];


export default function AboutSection() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLDivElement>(null);
  const [sectionVisible, setSectionVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!sectionVisible) return;
    timeline.forEach((_, i) => {
      setTimeout(() => {
        setVisibleItems((prev) => new Set([...prev, i]));
      }, i * 120);
    });
  }, [sectionVisible]);

  return (
    <section id="about" className="py-20 bg-white overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-14">
          <div className="accent-bar mb-4" />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <h2 className="text-section-title text-deep-navy mb-3">
                About BHEL
              </h2>
              <p className="text-slate-text text-lg max-w-xl leading-relaxed">
                India's largest integrated power plant equipment manufacturer and one of the nine maharatna public sector enterprises.
              </p>
            </div>
            <a
              href="https://www.bhel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-enterprise-blue font-semibold text-sm hover:gap-3 transition-all">
              
              Visit Official Website
              <Icon name="ArrowTopRightOnSquareIcon" size={16} />
            </a>
          </div>
        </div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Images */}
          <div className="flex flex-col gap-4">
            <div className="relative rounded-2xl overflow-hidden h-72 lg:h-80 shadow-enterprise-lg">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1394a91a7-1768388573387.png"
                alt="Modern industrial manufacturing facility with large mechanical equipment, clean workshop floor, bright lighting"
                fill
                className="object-cover project-img"
                sizes="(max-width: 1024px) 100vw, 50vw" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <div className="text-xs font-semibold uppercase tracking-wider text-sky-blue mb-1">Headquarters</div>
                <div className="font-bold text-lg">New Delhi, India</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-xl overflow-hidden h-44 shadow-enterprise">
                <AppImage
                  src="https://images.unsplash.com/photo-1594664744849-8ed8f39b07b5"
                  alt="Power plant turbine hall interior, massive industrial turbines in row, clean industrial facility"
                  fill
                  className="object-cover project-img"
                  sizes="(max-width: 1024px) 50vw, 25vw" />
                
                <div className="absolute inset-0 bg-deep-navy/30" />
                <div className="absolute bottom-3 left-3 text-white text-xs font-semibold">Power Division</div>
              </div>
              <div className="relative rounded-xl overflow-hidden h-44 shadow-enterprise">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_18f05cd97-1767756271445.png"
                  alt="High voltage electrical transformer substation outdoors, large transformers with power lines against clear sky"
                  fill
                  className="object-cover project-img"
                  sizes="(max-width: 1024px) 50vw, 25vw" />
                
                <div className="absolute inset-0 bg-deep-navy/30" />
                <div className="absolute bottom-3 left-3 text-white text-xs font-semibold">Transmission</div>
              </div>
            </div>
          </div>

          {/* Right: Text content */}
          <div className="flex flex-col justify-center gap-6">
            <div className="glass-card rounded-2xl p-6 border border-ice-blue/50">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-enterprise-blue rounded-lg flex items-center justify-center">
                  <Icon name="StarIcon" size={20} className="text-white" variant="solid" />
                </div>
                <div>
                  <div className="font-bold text-deep-navy">Maharatna Status</div>
                  <div className="text-steel-grey text-sm">Government of India Enterprise</div>
                </div>
              </div>
              <p className="text-slate-text text-sm leading-relaxed">
                BHEL is one of India's nine Maharatna CPSEs — the highest honor awarded to select Public Sector Enterprises for their operational scale, financial performance, and national contribution. Established in 1964 under India's industrial policy, BHEL has been the backbone of India's power infrastructure for over six decades.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-deep-navy text-lg mb-3">Core Business Areas</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                { area: 'Power Generation', icon: 'BoltIcon', detail: 'Thermal, Hydro, Gas, Nuclear, Solar' },
                { area: 'Transmission', icon: 'SignalIcon', detail: 'Transformers, Switchgear, HVDC' },
                { area: 'Transportation', icon: 'TruckIcon', detail: 'Locomotives, EMU, Traction' },
                { area: 'Defence', icon: 'ShieldCheckIcon', detail: '5 decades of strategic supply' },
                { area: 'Oil & Gas', icon: 'FireIcon', detail: 'Well Heads, X-Mas Trees' },
                { area: 'New Energy', icon: 'SunIcon', detail: 'BESS, EV Chargers, Green H₂' }].
                map((item) =>
                <div key={item.area} className="flex items-start gap-3 p-3 rounded-lg bg-off-white border border-silver hover:border-sky-blue transition-colors group">
                    <Icon name={item.icon as any} size={18} className="text-enterprise-blue mt-0.5 flex-shrink-0 group-hover:text-sky-blue transition-colors" />
                    <div>
                      <div className="font-semibold text-deep-navy text-sm">{item.area}</div>
                      <div className="text-steel-grey text-xs">{item.detail}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* History Timeline */}
        <div className="bg-deep-navy rounded-2xl p-8 lg:p-10 mb-12">
          <h3 className="text-white font-bold text-2xl mb-2">60 Years of Engineering Legacy</h3>
          <p className="text-steel-grey text-sm mb-8">Key milestones in BHEL's journey of nation-building</p>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-sky-blue/30 hidden md:block" />
            <div className="space-y-6">
              {timeline.map((item, i) =>
              <div
                key={item.year}
                className={`flex gap-6 transition-all duration-500 ${
                visibleItems.has(i) ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`
                }
                style={{ transitionDelay: `${i * 80}ms` }}>
                
                  <div className="flex-shrink-0 relative">
                    <div className="timeline-dot hidden md:block" />
                    <span className="text-sky-blue font-bold text-sm md:ml-6">{item.year}</span>
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed">{item.event}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Manufacturing Units Grid */}
        <div>
          <h3 className="font-bold text-deep-navy text-xl mb-6 flex items-center gap-2">
            <Icon name="MapPinIcon" size={20} className="text-sky-blue" />
            16 Manufacturing Units Across India
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {manufacturingUnits.map((unit) =>
            <div key={unit.name} className="achievement-card p-4">
                <div className="font-bold text-deep-navy text-sm mb-1">{unit.name}</div>
                <div className="text-enterprise-blue text-xs font-medium mb-1">{unit.specialty}</div>
                <div className="text-steel-grey text-xs flex items-center gap-1">
                  <Icon name="MapPinIcon" size={10} />
                  {unit.state}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}