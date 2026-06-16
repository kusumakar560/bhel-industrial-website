import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const footerSections = [
  {
    title: 'ABOUT BHEL',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'History & Timeline', href: '/about#timeline' },
      { label: 'Leadership', href: '/about#leadership' },
      { label: 'Achievements', href: '/about#achievements' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'Business Segments', href: '/about#segments' },
      { label: 'Manufacturing Units', href: '/about#manufacturing' },
      { label: 'Projects', href: '/projects' },
      { label: 'Global Presence', href: '/about#global' },
    ],
  },
  {
    title: 'INVESTORS',
    links: [
      { label: 'Investor Relations', href: '/about#investors' },
      { label: 'Annual Reports', href: '/about#investors' },
      { label: 'Financial Results', href: '/about#investors' },
      { label: 'Corporate Governance', href: '/about#investors' },
    ],
  },
  {
    title: 'RESEARCH',
    links: [
      { label: 'R&D Centers', href: '/about#research' },
      { label: 'Innovation', href: '/about#research' },
      { label: 'Patents', href: '/about#research' },
      { label: 'Technologies', href: '/technologies' },
    ],
  },
  {
    title: 'CAREERS',
    links: [
      { label: 'Jobs & Careers', href: 'https://careers.bhel.in' },
      { label: 'Open Roles', href: 'https://careers.bhel.in' },
      { label: 'Engineer Trainee', href: 'https://careers.bhel.in' },
      { label: 'Campus Recruitment', href: 'https://careers.bhel.in' },
    ],
  },
  {
    title: 'CONTACT',
    links: [
      { label: 'Contact Us', href: '/about#contact' },
      { label: 'Worldwide Offices', href: '/about#global' },
      { label: 'Tenders', href: 'https://www.bhel.com/tenders' },
      { label: 'Vendor Registration', href: 'https://www.bhel.com' },
    ],
  },
];

const socialLinks = [
  { label: 'Website', href: 'https://www.bhel.com', icon: 'globe' },
  { label: 'Facebook', href: 'https://www.facebook.com/BHELOfficial', icon: 'facebook' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/bharat-heavy-electricals-limited', icon: 'linkedin' },
  { label: 'X (Twitter)', href: 'https://twitter.com/BHEL_India', icon: 'twitter' },
  { label: 'Instagram', href: 'https://www.instagram.com/bhel.india', icon: 'instagram' },
  { label: 'YouTube', href: 'https://www.youtube.com/BHELIndia', icon: 'youtube' },
];

function SocialIcon({ type }: { type: string }) {
  const icons: Record<string, React.ReactNode> = {
    globe: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    facebook: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
    linkedin: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>
      </svg>
    ),
    twitter: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    instagram: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
    youtube: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0F172A"/>
      </svg>
    ),
  };
  return <>{icons[type] || null}</>;
}

export default function Footer() {
  return (
    <footer className="footer-enterprise text-white">
      {/* Top bar */}
      <div className="border-b border-white/10 py-3 px-6">
        <div className="max-w-7xl mx-auto flex justify-end">
          <span className="text-xs text-steel-grey">Investor Relations India</span>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <AppLogo
                src="/assets/images/BHEL_logo.svg-1781363502479.png"
                size={40}
              />
              <span
                className="text-white font-bold text-sm leading-tight"
                style={{ fontFamily: 'Times New Roman, serif', letterSpacing: '0.5px' }}
              >
                BHARAT HEAVY ELECTRICALS LIMITED
              </span>
            </div>
            <p className="text-steel-grey text-sm leading-relaxed">
              India's largest engineering enterprise in energy and infrastructure sectors. Powering India since 1964 with 205+ GW of generating equipment supplied.
            </p>
            {/* Social icons */}
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-steel-grey hover:bg-sky-blue hover:text-deep-navy hover:border-sky-blue transition-all duration-300"
                >
                  <SocialIcon type={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerSections.map((section) => (
            <div key={section.title} className="lg:col-span-1">
              <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-5">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-steel-grey hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-steel-grey">
            © BHEL 2026 · Bharat Heavy Electricals Limited. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-steel-grey">
            {['Corporate information', 'Privacy notice', 'Cookie notice', 'Terms of use', 'Digital ID', 'Trust center', 'Whistleblowing'].map((item) => (
              <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}