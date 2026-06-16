'use client';

import React, { useRef, useEffect, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

// BENTO GRID AUDIT
// Array has 6 cards: [YadadriProject, HVDCProject, HydroProject, NuclearProject, LocomotiveProject, NavalProject]
// Row 1: [col-1+2: YadadriProject cs-2 rs-2] [col-3: HVDCProject cs-1]
// Row 2: [col-1+2: YadadriProject (cont)] [col-3: HydroProject cs-1]
// Row 3: [col-1: NuclearProject cs-1] [col-2: LocomotiveProject cs-1] [col-3: NavalProject cs-1]
// Placed 6/6 ✓

const projects = [
{
  id: 'yadadri',
  title: 'Yadadri Thermal Power Station',
  subtitle: '5 × 800 MW Supercritical, Telangana',
  description: 'One of India\'s largest supercritical thermal power projects. BHEL is executing the complete 5×800 MW plant for TSGENCO with indigenous 800 MW supercritical boilers and turbine-generators — marking a landmark in India\'s energy security.',
  image: "https://images.unsplash.com/photo-1632963206438-5da6a50d7868",
  alt: 'Large thermal power station with multiple cooling towers and smoke stacks at dusk, industrial power plant complex',
  category: 'Thermal Power',
  stats: ['4,000 MW Total', '800 MW Units', 'Supercritical Technology'],
  color: 'text-sky-blue',
  featured: true
},
{
  id: 'hvdc',
  title: 'Khavda–Nagpur HVDC Link',
  subtitle: '±800 kV, 6,000 MW Bipole Link',
  description: 'India\'s first ±800 kV 6,000 MW HVDC bipole transmission link — a landmark in India\'s power grid modernization.',
  image: "https://images.unsplash.com/photo-1648614785143-530b75a9dea1",
  alt: 'High voltage power transmission lines and pylons stretching across landscape, electricity infrastructure',
  category: 'Transmission',
  stats: ['6,000 MW', '±800 kV'],
  color: 'text-tech-cyan',
  featured: false
},
{
  id: 'parbati',
  title: 'Parbati-II Hydro Plant',
  subtitle: '600 MW (3×200 MW), Himachal Pradesh',
  description: 'High-altitude run-of-river hydroelectric project in Kullu, HP. BHEL supplied all three 200 MW Francis turbine-generators for this challenging Himalayan terrain project.',
  image: "https://images.unsplash.com/photo-1729312899738-0144c1820770",
  alt: 'Mountain river hydro dam in Himalayan terrain, green forested slopes, clear water flowing through valley',
  category: 'Hydro Power',
  stats: ['600 MW Total', 'Francis Turbines'],
  color: 'text-success-green',
  featured: false
},
{
  id: 'nuclear',
  title: 'RAPP Nuclear Project',
  subtitle: '700 MWe, Rajasthan (NPCIL)',
  description: 'BHEL supplies critical nuclear steam supply system (NSSS) components for the 700 MWe PHWR units at Rajasthan Atomic Power Project — supporting India\'s indigenous nuclear program.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ff19fed7-1781364224274.png",
  alt: 'Nuclear power plant building with dome structure and support facilities, clean energy infrastructure',
  category: 'Nuclear',
  stats: ['700 MWe', 'PHWR Technology', '56% Market Share'],
  color: 'text-violet-500',
  featured: false
},
{
  id: 'locomotive',
  title: 'ICF EMU Rake',
  subtitle: 'BHEL Propulsion & Traction Electrics',
  description: 'ICF\'s first EMU rake with complete BHEL propulsion system and traction electrics — a milestone in Indian Railways\' indigenization journey.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_17474620e-1781364223704.png",
  alt: 'Electric multiple unit EMU train at station platform, modern commuter rail system, urban transport',
  category: 'Transportation',
  stats: ['IGBT Propulsion', 'Made in India'],
  color: 'text-amber-500',
  featured: false
},
{
  id: 'naval',
  title: 'INS Nilgiri IPMS',
  subtitle: 'Integrated Platform Management System',
  description: 'BHEL supplied the Integrated Platform Management System (IPMS) for INS Nilgiri — India\'s first Project-17A stealth frigate, marking BHEL\'s growing role in naval electronics.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_11e978006-1781364223421.png",
  alt: 'Modern naval warship at sea, military frigate with advanced electronics systems, ocean background',
  category: 'Defence',
  stats: ['P-17A Frigate', 'IPMS System'],
  color: 'text-slate-600',
  featured: false
}];


function ProjectCard({ project, featured }: {project: typeof projects[0];featured?: boolean;}) {
  if (featured) {
    return (
      <div className={`project-card col-span-1 md:col-span-2 row-span-2 h-full min-h-[480px] group`}>
        <div className="relative w-full h-full min-h-[480px] rounded-2xl overflow-hidden shadow-enterprise-lg">
          <AppImage
            src={project.image}
            alt={project.alt}
            fill
            priority
            className="object-cover project-img"
            sizes="(max-width: 768px) 100vw, 66vw" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/40 to-transparent" />
          <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <span className={`tag-pill bg-sky-blue/20 border border-sky-blue/40 ${project.color} mb-4`}>
                {project.category}
              </span>
            </div>
            <div>
              <h3 className="text-white font-bold text-2xl lg:text-3xl mb-2 leading-tight">{project.title}</h3>
              <p className="text-sky-blue font-semibold text-sm mb-3">{project.subtitle}</p>
              <p className="text-white/70 text-sm leading-relaxed mb-5 max-w-lg">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.stats.map((stat) =>
                <span key={stat} className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-white/20">
                    {stat}
                  </span>
                )}
              </div>
              <button className="btn-primary text-sm px-5 py-2.5">
                View Project Details
                <Icon name="ArrowRightIcon" size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="project-card group h-full min-h-[220px]">
      <div className="relative w-full h-full min-h-[220px] rounded-xl overflow-hidden shadow-enterprise">
        <AppImage
          src={project.image}
          alt={project.alt}
          fill
          className="object-cover project-img"
          sizes="(max-width: 768px) 100vw, 33vw" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-deep-navy/30 to-transparent" />
        <div className="absolute inset-0 p-4 flex flex-col justify-between">
          <span className={`tag-pill bg-black/30 backdrop-blur-sm border border-white/20 text-white self-start`}>
            {project.category}
          </span>
          <div>
            <h4 className="text-white font-bold text-base leading-tight mb-1">{project.title}</h4>
            <p className={`text-xs font-semibold mb-2 ${project.color}`}>{project.subtitle}</p>
            <div className="flex flex-wrap gap-1">
              {project.stats.slice(0, 2).map((stat) =>
              <span key={stat} className="px-2 py-0.5 bg-white/10 text-white text-xs rounded-full border border-white/15">
                  {stat}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>);

}

export default function ProjectsSection() {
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

  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 bg-white overflow-hidden" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-12">
          <div>
            <div className="accent-bar mb-4" />
            <h2 className="text-section-title text-deep-navy mb-3">Mega Projects Showcase</h2>
            <p className="text-slate-text text-lg max-w-xl leading-relaxed">
              Landmark projects defining India's energy, transport, and defence infrastructure — engineered by BHEL.
            </p>
          </div>
          <button className="btn-primary text-sm self-start lg:self-end">
            View All Projects
            <Icon name="ArrowRightIcon" size={16} />
          </button>
        </div>

        {/* Bento grid */}
        {/* Row 1: [col-1+2: YadadriProject cs-2 rs-2] [col-3: HVDCProject cs-1] */}
        {/* Row 2: [col-1+2: YadadriProject (cont)] [col-3: HydroProject cs-1] */}
        {/* Row 3: [col-1: NuclearProject cs-1] [col-2: LocomotiveProject cs-1] [col-3: NavalProject cs-1] */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-700 ${visible ? 'opacity-100' : 'opacity-100'}`}>
          
          {/* Featured: col-span-2 row-span-2 */}
          <div className="md:col-span-2 md:row-span-2">
            <ProjectCard project={featured} featured />
          </div>

          {/* col-3 row-1: HVDC */}
          <div className="md:col-span-1">
            <ProjectCard project={rest[0]} />
          </div>

          {/* col-3 row-2: Parbati Hydro */}
          <div className="md:col-span-1">
            <ProjectCard project={rest[1]} />
          </div>

          {/* Row 3: Nuclear, Locomotive, Naval */}
          <div className="md:col-span-1">
            <ProjectCard project={rest[2]} />
          </div>
          <div className="md:col-span-1">
            <ProjectCard project={rest[3]} />
          </div>
          <div className="md:col-span-1">
            <ProjectCard project={rest[4]} />
          </div>
        </div>

        {/* Impact statement */}
        <div className="mt-10 bg-navy-gradient rounded-2xl p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
          { value: '1,000+', label: 'Utility Sets Commissioned', sub: 'Across thermal, hydro, gas, nuclear' },
          { value: '₹92,535 Cr', label: 'Order Inflow FY25', sub: 'Highest ever in BHEL history' },
          { value: '8.1 GW', label: 'Capacity Commissioned FY25', sub: 'Synchronized during the year' }].
          map((item) =>
          <div key={item.label} className="flex flex-col items-center">
              <div className="text-sky-blue font-bold text-3xl mb-1">{item.value}</div>
              <div className="text-white font-semibold text-sm mb-1">{item.label}</div>
              <div className="text-steel-grey text-xs">{item.sub}</div>
            </div>
          )}
        </div>
      </div>
    </section>);

}