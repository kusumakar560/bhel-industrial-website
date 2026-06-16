'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

interface SubItem {
  label: string;
  href: string;
  description: string;
  icon: string;
}

interface NavItem {
  label: string;
  href?: string;
  children?: SubItem[];
  featured?: {image: string;alt: string;title: string;desc: string;href: string;};
}

const navItems: NavItem[] = [
{
  label: 'About BHEL',
  children: [
  { label: 'Company Overview', href: '/about', description: 'History, mission & vision of BHEL', icon: 'BuildingOffice2Icon' },
  { label: 'History & Timeline', href: '/about#timeline', description: '60+ years of engineering legacy', icon: 'ClockIcon' },
  { label: 'Leadership', href: '/about#leadership', description: 'Board of Directors & senior management', icon: 'UsersIcon' },
  { label: 'Rankings & Achievements', href: '/about#achievements', description: 'Awards, recognitions & milestones', icon: 'TrophyIcon' }],

  featured: {
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_117ff0419-1768829044104.png",
    alt: 'BHEL corporate headquarters building',
    title: 'Maharatna Enterprise',
    desc: 'One of India\'s 9 Maharatna PSUs powering the nation since 1964.',
    href: '/about'
  }
},
{
  label: 'Operations',
  children: [
  { label: 'Manufacturing Units', href: '/about#manufacturing', description: '16 world-class plants across India', icon: 'CogIcon' },
  { label: 'Global Presence', href: '/about#global', description: 'Projects in 80+ countries worldwide', icon: 'GlobeAltIcon' },
  { label: 'Infrastructure', href: '/about#infrastructure', description: 'State-of-the-art facilities & labs', icon: 'BuildingLibraryIcon' },
  { label: 'Facilities', href: '/about#facilities', description: 'R&D, testing & production centers', icon: 'BeakerIcon' }],

  featured: {
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_194e55e3c-1772438183009.png",
    alt: 'Industrial manufacturing facility with heavy machinery',
    title: '16 Manufacturing Units',
    desc: 'From Bhopal to Trichy — engineering excellence at every facility.',
    href: '/about#manufacturing'
  }
},
{
  label: 'Projects',
  children: [
  { label: 'Thermal Projects', href: '/projects', description: 'Supercritical & ultra-supercritical plants', icon: 'FireIcon' },
  { label: 'Renewable Projects', href: '/projects#renewable', description: 'Solar, wind & hydro installations', icon: 'SunIcon' },
  { label: 'Defence Projects', href: '/projects#defence', description: 'Strategic defence systems & equipment', icon: 'ShieldCheckIcon' },
  { label: 'Rail Systems', href: '/projects#rail', description: 'Electric locomotives & metro systems', icon: 'TruckIcon' },
  { label: 'Mega Infrastructure', href: '/projects#infra', description: 'Transmission & smart grid projects', icon: 'BoltIcon' }],

  featured: {
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e6d5df1e-1766474945356.png",
    alt: 'Large thermal power plant with cooling towers at sunset',
    title: '205+ GW Supplied',
    desc: 'India\'s largest power equipment supplier with projects across 80+ nations.',
    href: '/projects'
  }
},
{
  label: 'Technologies',
  children: [
  { label: 'AI Systems', href: '/technologies', description: 'AI-powered industrial automation', icon: 'CpuChipIcon' },
  { label: 'Industry 5.0', href: '/technologies#industry5', description: 'Human-centric smart manufacturing', icon: 'SparklesIcon' },
  { label: 'Green Hydrogen', href: '/technologies#hydrogen', description: 'Electrolyser & fuel cell systems', icon: 'BeakerIcon' },
  { label: 'Smart Manufacturing', href: '/technologies#smart', description: 'Digital factory & IoT integration', icon: 'CogIcon' },
  { label: 'Digital Twin', href: '/technologies#twin', description: 'Virtual plant simulation systems', icon: 'Square3Stack3DIcon' },
  { label: 'Smart Grid', href: '/technologies#grid', description: 'Intelligent power distribution', icon: 'BoltIcon' }],

  featured: {
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_10cc0312d-1772149863959.png",
    alt: 'Advanced technology circuit board with glowing components',
    title: 'Future-Ready Technologies',
    desc: 'Pioneering AI, hydrogen & digital twin technologies for tomorrow.',
    href: '/technologies'
  }
},
{
  label: 'Research',
  children: [
  { label: 'Innovation Hub', href: '/about#research', description: 'Cutting-edge R&D programs', icon: 'LightBulbIcon' },
  { label: 'R&D Centers', href: '/about#research', description: '6 dedicated research facilities', icon: 'BeakerIcon' },
  { label: 'Future Technologies', href: '/technologies', description: 'Next-gen engineering solutions', icon: 'RocketLaunchIcon' },
  { label: 'Patents', href: '/about#research', description: '5,942+ patents filed & granted', icon: 'DocumentTextIcon' }],

  featured: {
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_189eb4cea-1772669536972.png",
    alt: 'Scientists working in a modern research laboratory',
    title: '5,942+ Patents',
    desc: 'Driving innovation with world-class R&D across 6 dedicated centers.',
    href: '/about#research'
  }
},
{
  label: 'Investors',
  children: [
  { label: 'Financial Reports', href: '/about#investors', description: 'Annual reports & quarterly results', icon: 'ChartBarIcon' },
  { label: 'Corporate Governance', href: '/about#investors', description: 'Board structure & compliance', icon: 'ScaleIcon' },
  { label: 'Sustainability Reports', href: '/about#investors', description: 'ESG & Harit BHEL initiatives', icon: 'LeafIcon' }],

  featured: {
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_123e1afd4-1772098501193.png",
    alt: 'Financial charts and graphs on a digital screen',
    title: '₹1,96,328 Cr Order Book',
    desc: 'Highest ever order book in BHEL history. BSE: 500103 | NSE: BHEL.',
    href: '/about#investors'
  }
},
{
  label: 'Media',
  children: [
  { label: 'News', href: '/about#news', description: 'Latest BHEL announcements', icon: 'NewspaperIcon' },
  { label: 'Press Releases', href: '/about#news', description: 'Official press communications', icon: 'DocumentTextIcon' },
  { label: 'Image Gallery', href: '/about#gallery', description: 'Projects, facilities & events', icon: 'PhotoIcon' }]

},
{
  label: 'Careers',
  children: [
  { label: 'Opportunities', href: 'https://careers.bhel.in', description: 'Current job openings at BHEL', icon: 'BriefcaseIcon' },
  { label: 'Training Programs', href: 'https://careers.bhel.in', description: 'Apprenticeship & skill development', icon: 'AcademicCapIcon' },
  { label: 'Graduate Programs', href: 'https://careers.bhel.in', description: 'Engineer Trainee recruitment', icon: 'UserGroupIcon' }]

}];


export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {document.body.style.overflow = '';};
  }, [mobileOpen]);

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchOpen]);

  const handleMenuEnter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(label);
  };

  const handleMenuLeave = () => {
    closeTimer.current = setTimeout(() => setActiveMenu(null), 150);
  };

  const isLight = scrolled;

  const searchSuggestions = [
  { label: 'Thermal Power Projects', href: '/projects' },
  { label: 'Manufacturing Units', href: '/about#manufacturing' },
  { label: 'Green Hydrogen Technology', href: '/technologies#hydrogen' },
  { label: 'Leadership Team', href: '/about#leadership' },
  { label: 'Annual Report FY25', href: '/about#investors' },
  { label: 'R&D Centers', href: '/about#research' }].
  filter((s) => searchQuery.length > 1 ? s.label.toLowerCase().includes(searchQuery.toLowerCase()) : true);

  return (
    <>
      {/* Top utility bar */}
      <div className="bg-deep-navy text-white border-b border-white/10 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center py-2">
          <div className="flex items-center gap-6 text-xs text-steel-grey">
            <span className="flex items-center gap-1.5">
              <Icon name="GlobeAltIcon" size={13} className="text-sky-blue" />
              India | EN
            </span>
            <span className="text-white/20">|</span>
            <span>BSE: 500103 &nbsp;·&nbsp; NSE: BHEL</span>
            <span className="text-white/20">|</span>
            <span className="text-success-green font-semibold">₹28,339 Cr Revenue FY25</span>
          </div>
          <div className="flex items-center gap-5 text-xs text-steel-grey">
            <a href="https://www.bhel.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-blue transition-colors flex items-center gap-1">
              <Icon name="GlobeAltIcon" size={13} />
              www.bhel.com
            </a>
            <a href="https://careers.bhel.in" target="_blank" rel="noopener noreferrer" className="hover:text-sky-blue transition-colors">Careers</a>
            <a href="https://www.bhel.com/tenders" target="_blank" rel="noopener noreferrer" className="hover:text-sky-blue transition-colors">Tenders</a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-400 ${
        isLight ?
        'bg-white/97 backdrop-blur-xl shadow-enterprise border-b border-silver' :
        'bg-deep-navy'}`
        }>
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo + Brand */}
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <div className="relative transition-transform duration-300 group-hover:scale-105">
                <AppLogo
                  src="/assets/images/BHEL_logo.svg-1781363502479.png"
                  size={45}
                  className="object-contain" />
                
              </div>
              <div className="flex flex-col justify-center">
                <span
                  className={`font-bold leading-tight tracking-wide transition-colors duration-300 hidden sm:block ${
                  isLight ? 'text-deep-navy' : 'text-white'}`
                  }
                  style={{
                    fontFamily: 'Times New Roman, serif',
                    fontSize: '13px',
                    fontWeight: 700,
                    letterSpacing: '0.5px',
                    lineHeight: 1.3,
                    maxWidth: '200px'
                  }}>
                  
                  BHARAT HEAVY ELECTRICALS
                  <span className="block">LIMITED</span>
                </span>
                <span
                  className="text-sky-blue text-xs font-medium hidden lg:block"
                  style={{ fontSize: '10px', letterSpacing: '1.5px', marginTop: '1px' }}>
                  
                  A GOVT. OF INDIA ENTERPRISE
                </span>
              </div>
            </Link>

            {/* Desktop Mega Nav */}
            <nav className="hidden lg:flex items-center gap-0.5" ref={menuRef}>
              {navItems.map((item) =>
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && handleMenuEnter(item.label)}
                onMouseLeave={handleMenuLeave}>
                
                  {item.children ?
                <button
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  isLight ?
                  activeMenu === item.label ?
                  'text-enterprise-blue bg-ice-blue/60' : 'text-slate-text hover:text-enterprise-blue hover:bg-ice-blue/40' :
                  activeMenu === item.label ?
                  'text-sky-blue bg-white/15' : 'text-white/80 hover:text-white hover:bg-white/10'}`
                  }>
                  
                      {item.label}
                      <Icon
                    name="ChevronDownIcon"
                    size={14}
                    className={`transition-transform duration-200 ${activeMenu === item.label ? 'rotate-180' : ''}`} />
                  
                    </button> :

                <Link
                  href={item.href || '#'}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  isLight ?
                  'text-slate-text hover:text-enterprise-blue hover:bg-ice-blue/40' : 'text-white/80 hover:text-white hover:bg-white/10'}`
                  }>
                  
                      {item.label}
                    </Link>
                }

                  {/* Mega Dropdown */}
                  {item.children && activeMenu === item.label &&
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-1 z-50"
                  onMouseEnter={() => handleMenuEnter(item.label)}
                  onMouseLeave={handleMenuLeave}
                  style={{ minWidth: item.featured ? '680px' : '360px' }}>
                  
                      {/* Arrow */}
                      <div className="flex justify-center">
                        <div className="w-3 h-3 bg-white border-l border-t border-silver rotate-45 -mb-1.5 shadow-sm" />
                      </div>
                      <div className="bg-white rounded-2xl shadow-2xl border border-silver/60 overflow-hidden">
                        <div className={`grid ${item.featured ? 'grid-cols-5' : 'grid-cols-1'}`}>
                          {/* Links column */}
                          <div className={`${item.featured ? 'col-span-3' : 'col-span-1'} p-5`}>
                            <p className="text-xs font-bold uppercase tracking-widest text-steel-grey mb-4 px-2">
                              {item.label}
                            </p>
                            <div className="grid grid-cols-1 gap-1">
                              {item.children.map((child) =>
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setActiveMenu(null)}
                            className="flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-ice-blue/50 transition-all duration-150 group/item">
                            
                                  <div className="w-9 h-9 rounded-lg bg-sky-blue/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-sky-blue/20 transition-colors">
                                    <Icon name={child.icon as any} size={17} className="text-enterprise-blue" />
                                  </div>
                                  <div>
                                    <div className="text-sm font-semibold text-deep-navy group-hover/item:text-enterprise-blue transition-colors">
                                      {child.label}
                                    </div>
                                    <div className="text-xs text-steel-grey mt-0.5 leading-relaxed">
                                      {child.description}
                                    </div>
                                  </div>
                                </Link>
                          )}
                            </div>
                          </div>

                          {/* Featured panel */}
                          {item.featured &&
                      <div className="col-span-2 bg-gradient-to-br from-deep-navy to-enterprise-blue p-5 flex flex-col justify-between">
                              <div>
                                <div className="rounded-xl overflow-hidden mb-4 aspect-video">
                                  <img
                              src={item.featured.image}
                              alt={item.featured.alt}
                              className="w-full h-full object-cover opacity-80" />
                            
                                </div>
                                <h4 className="text-white font-bold text-sm mb-1">{item.featured.title}</h4>
                                <p className="text-white/65 text-xs leading-relaxed">{item.featured.desc}</p>
                              </div>
                              <Link
                          href={item.featured.href}
                          onClick={() => setActiveMenu(null)}
                          className="mt-4 flex items-center gap-2 text-sky-blue text-xs font-semibold hover:gap-3 transition-all">
                          
                                Explore More
                                <Icon name="ArrowRightIcon" size={13} />
                              </Link>
                            </div>
                      }
                        </div>
                      </div>
                    </div>
                }
                </div>
              )}

              {/* Contact link */}
              <Link
                href="/about#contact"
                className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                isLight ?
                'text-slate-text hover:text-enterprise-blue hover:bg-ice-blue/40' : 'text-white/80 hover:text-white hover:bg-white/10'}`
                }>
                
                Contact
              </Link>
            </nav>

            {/* Desktop right actions */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Search button */}
              <button
                onClick={() => setSearchOpen(true)}
                className={`p-2.5 rounded-lg transition-all duration-200 ${
                isLight ?
                'text-slate-text hover:bg-ice-blue/50 hover:text-enterprise-blue' : 'text-white/70 hover:bg-white/10 hover:text-white'}`
                }
                aria-label="Search">
                
                <Icon name="MagnifyingGlassIcon" size={19} />
              </button>
            </div>

            {/* Mobile hamburger */}
            <button
              className={`lg:hidden p-2 rounded-md transition-colors ${
              isLight ? 'text-deep-navy hover:bg-ice-blue/40' : 'text-white hover:bg-white/10'}`
              }
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation">
              
              {mobileOpen ?
              <Icon name="XMarkIcon" size={24} /> :

              <Icon name="Bars3Icon" size={24} />
              }
            </button>
          </div>
        </div>
      </header>

      {/* Enterprise Search Overlay */}
      {searchOpen &&
      <div
        className="fixed inset-0 z-[60] bg-deep-navy/80 backdrop-blur-md flex items-start justify-center pt-24 px-4"
        onClick={(e) => {if (e.target === e.currentTarget) setSearchOpen(false);}}>
        
          <div className="w-full max-w-2xl">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-silver">
                <Icon name="MagnifyingGlassIcon" size={20} className="text-steel-grey flex-shrink-0" />
                <input
                ref={searchRef}
                type="text"
                placeholder="Search projects, technologies, facilities, reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 text-deep-navy text-base outline-none placeholder:text-steel-grey bg-transparent" />
              
                <button
                onClick={() => setSearchOpen(false)}
                className="p-1.5 rounded-lg hover:bg-ice-blue/50 text-steel-grey transition-colors">
                
                  <Icon name="XMarkIcon" size={18} />
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs font-bold uppercase tracking-widest text-steel-grey mb-3 px-2">
                  {searchQuery.length > 1 ? 'Search Results' : 'Quick Links'}
                </p>
                <div className="space-y-1">
                  {searchSuggestions.slice(0, 6).map((s) =>
                <Link
                  key={s.label}
                  href={s.href}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-ice-blue/50 transition-colors group">
                  
                      <Icon name="MagnifyingGlassIcon" size={15} className="text-steel-grey group-hover:text-enterprise-blue" />
                      <span className="text-sm text-deep-navy group-hover:text-enterprise-blue font-medium">{s.label}</span>
                      <Icon name="ArrowRightIcon" size={14} className="ml-auto text-steel-grey opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                )}
                </div>
                <div className="mt-4 pt-4 border-t border-silver flex flex-wrap gap-2">
                  {['Projects', 'Technologies', 'Leadership', 'Manufacturing', 'Investors'].map((tag) =>
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="px-3 py-1.5 rounded-full bg-ice-blue/60 text-enterprise-blue text-xs font-medium hover:bg-sky-blue/20 transition-colors">
                  
                      {tag}
                    </button>
                )}
                </div>
              </div>
            </div>
          </div>
        </div>
      }

      {/* Mobile menu overlay */}
      {mobileOpen &&
      <div className="fixed inset-0 z-40 bg-deep-navy lg:hidden overflow-y-auto">
          <div className="flex flex-col min-h-full pt-20 px-6 pb-8">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/10">
              <AppLogo src="/assets/images/BHEL_logo.svg-1781363502479.png" size={40} />
              <span className="text-white font-bold text-sm" style={{ fontFamily: 'Times New Roman, serif', letterSpacing: '0.5px' }}>
                BHARAT HEAVY ELECTRICALS LIMITED
              </span>
            </div>

            {/* Mobile search */}
            <div className="mb-4 flex items-center gap-2 bg-white/10 rounded-xl px-4 py-3">
              <Icon name="MagnifyingGlassIcon" size={17} className="text-white/50" />
              <input
              type="text"
              placeholder="Search..."
              className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-white/40" />
            
            </div>

            <nav className="flex flex-col gap-1 flex-1">
              {navItems.map((item, i) =>
            <div key={item.label}>
                  {item.children ?
              <details className="group">
                      <summary className="flex items-center justify-between text-white/80 hover:text-white hover:bg-white/10 px-4 py-3.5 rounded-lg text-sm font-medium transition-colors cursor-pointer list-none">
                        {item.label}
                        <Icon name="ChevronDownIcon" size={16} className="text-sky-blue group-open:rotate-180 transition-transform" />
                      </summary>
                      <div className="ml-4 mt-1 space-y-0.5">
                        {item.children.map((child) =>
                  <Link
                    key={child.label}
                    href={child.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 text-white/60 hover:text-white px-4 py-2.5 rounded-lg text-sm transition-colors">
                    
                            <Icon name={child.icon as any} size={15} className="text-sky-blue/70" />
                            {child.label}
                          </Link>
                  )}
                      </div>
                    </details> :

              <Link
                href={item.href || '#'}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between text-white/80 hover:text-white hover:bg-white/10 px-4 py-3.5 rounded-lg text-sm font-medium transition-colors">
                
                      {item.label}
                      <Icon name="ChevronRightIcon" size={16} className="text-sky-blue" />
                    </Link>
              }
                </div>
            )}
              <Link
              href="/about#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between text-white/80 hover:text-white hover:bg-white/10 px-4 py-3.5 rounded-lg text-sm font-medium transition-colors">
              
                Contact
                <Icon name="ChevronRightIcon" size={16} className="text-sky-blue" />
              </Link>
            </nav>

            <div className="mt-auto pt-6 border-t border-white/10">
              <button
              onClick={() => setMobileOpen(false)}
              className="btn-primary w-full justify-center text-sm">
              
                Close Menu
                <Icon name="XMarkIcon" size={16} />
              </button>
            </div>
          </div>
        </div>
      }
    </>);

}