'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const officeLocations = [
  {
    city: 'New Delhi',
    role: 'Corporate Headquarters',
    address: 'BHEL House, Siri Fort, New Delhi – 110 049',
    phone: '+91-11-66337000',
    type: 'HQ',
  },
  {
    city: 'Bhopal',
    role: 'Heavy Electrical Plant (HEP)',
    address: 'Piplani, Bhopal – 462 022, Madhya Pradesh',
    phone: '+91-755-2570000',
    type: 'Manufacturing',
  },
  {
    city: 'Hyderabad',
    role: 'Corporate R&D Centre',
    address: 'Vikasnagar, Hyderabad – 500 093, Telangana',
    phone: '+91-40-23182000',
    type: 'R&D',
  },
  {
    city: 'Bengaluru',
    role: 'Electronics Division',
    address: 'Mysore Road, Bengaluru – 560 026, Karnataka',
    phone: '+91-80-26998000',
    type: 'Electronics',
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit handler — connect to backend API
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-off-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="accent-bar mb-4" />
          <h2 className="text-section-title text-deep-navy mb-3">Contact BHEL</h2>
          <p className="text-slate-text text-lg max-w-xl leading-relaxed">
            Connect with India's largest engineering enterprise — for projects, partnerships, investor relations, or career opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl border border-silver shadow-enterprise p-8">
            <h3 className="font-bold text-deep-navy text-xl mb-6 flex items-center gap-2">
              <Icon name="EnvelopeIcon" size={20} className="text-enterprise-blue" />
              Send an Enquiry
            </h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                  <Icon name="CheckCircleIcon" size={32} className="text-success-green" variant="solid" />
                </div>
                <h4 className="font-bold text-deep-navy text-lg mb-2">Enquiry Submitted</h4>
                <p className="text-slate-text text-sm max-w-xs">
                  Thank you for reaching out to BHEL. Our team will respond within 2 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-deep-navy uppercase tracking-wider">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Rajesh Kumar"
                      className="border border-silver rounded-lg px-4 py-3 text-sm text-deep-navy placeholder-steel-grey focus:outline-none focus:border-enterprise-blue focus:ring-2 focus:ring-enterprise-blue/10 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-deep-navy uppercase tracking-wider">Organization</label>
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="NTPC Limited"
                      className="border border-silver rounded-lg px-4 py-3 text-sm text-deep-navy placeholder-steel-grey focus:outline-none focus:border-enterprise-blue focus:ring-2 focus:ring-enterprise-blue/10 transition-all"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-deep-navy uppercase tracking-wider">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="rajesh@example.com"
                      className="border border-silver rounded-lg px-4 py-3 text-sm text-deep-navy placeholder-steel-grey focus:outline-none focus:border-enterprise-blue focus:ring-2 focus:ring-enterprise-blue/10 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-deep-navy uppercase tracking-wider">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="border border-silver rounded-lg px-4 py-3 text-sm text-deep-navy placeholder-steel-grey focus:outline-none focus:border-enterprise-blue focus:ring-2 focus:ring-enterprise-blue/10 transition-all"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-deep-navy uppercase tracking-wider">Subject *</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="border border-silver rounded-lg px-4 py-3 text-sm text-deep-navy focus:outline-none focus:border-enterprise-blue focus:ring-2 focus:ring-enterprise-blue/10 transition-all bg-white"
                  >
                    <option value="">Select a subject</option>
                    <option value="projects">Project Enquiry</option>
                    <option value="tenders">Tenders & Procurement</option>
                    <option value="investors">Investor Relations</option>
                    <option value="careers">Careers & Recruitment</option>
                    <option value="media">Media & Press</option>
                    <option value="general">General Enquiry</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-deep-navy uppercase tracking-wider">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Please describe your enquiry in detail..."
                    className="border border-silver rounded-lg px-4 py-3 text-sm text-deep-navy placeholder-steel-grey focus:outline-none focus:border-enterprise-blue focus:ring-2 focus:ring-enterprise-blue/10 transition-all resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary justify-center mt-2">
                  Submit Enquiry
                  <Icon name="PaperAirplaneIcon" size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Office locations + quick links */}
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="font-bold text-deep-navy text-lg mb-4 flex items-center gap-2">
                <Icon name="MapPinIcon" size={18} className="text-enterprise-blue" />
                Key Office Locations
              </h3>
              <div className="flex flex-col gap-3">
                {officeLocations.map((office) => (
                  <div key={office.city} className="bg-white rounded-xl border border-silver p-4 shadow-enterprise flex items-start gap-4 hover:border-sky-blue transition-colors group">
                    <div className="w-10 h-10 bg-ice-blue rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="BuildingOfficeIcon" size={18} className="text-enterprise-blue" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-bold text-deep-navy text-sm">{office.city}</span>
                        <span className="tag-pill bg-ice-blue text-enterprise-blue border border-sky-blue/20 text-xs">{office.type}</span>
                      </div>
                      <div className="text-enterprise-blue text-xs font-semibold mb-1">{office.role}</div>
                      <div className="text-steel-grey text-xs leading-relaxed">{office.address}</div>
                      <div className="text-steel-grey text-xs mt-1 flex items-center gap-1">
                        <Icon name="PhoneIcon" size={11} />
                        {office.phone}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="bg-deep-navy rounded-2xl p-6">
              <h4 className="text-white font-bold text-base mb-4">Quick Links</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Official Website', href: 'https://www.bhel.com', icon: 'GlobeAltIcon' },
                  { label: 'Tenders Portal', href: 'https://www.bhel.com', icon: 'DocumentTextIcon' },
                  { label: 'Investor Portal', href: 'https://www.bhel.com', icon: 'ChartBarIcon' },
                  { label: 'Career Portal', href: 'https://www.bhel.com', icon: 'BriefcaseIcon' },
                  { label: 'Annual Report', href: 'https://www.bhel.com', icon: 'BookOpenIcon' },
                  { label: 'CSR Activities', href: 'https://www.bhel.com', icon: 'HeartIcon' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors group"
                  >
                    <Icon name={link.icon as any} size={14} className="text-sky-blue flex-shrink-0" />
                    {link.label}
                    <Icon name="ArrowTopRightOnSquareIcon" size={11} className="opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}