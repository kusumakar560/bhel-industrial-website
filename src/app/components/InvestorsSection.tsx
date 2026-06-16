'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const financialHighlights = [
  { label: 'Revenue from Operations', value: '₹28,339 Cr', change: '+19%', positive: true, period: 'FY 2024-25' },
  { label: 'EBITDA', value: '₹1,745 Cr', change: '+32%', positive: true, period: 'FY 2024-25' },
  { label: 'Profit After Tax', value: '₹513 Cr', change: '+118%', positive: true, period: 'FY 2024-25' },
  { label: 'Outstanding Order Book', value: '₹1,96,328 Cr', change: 'Highest Ever', positive: true, period: 'As of FY25 End' },
  { label: 'Order Inflow FY25', value: '₹92,535 Cr', change: 'Highest Ever', positive: true, period: 'FY 2024-25' },
  { label: 'R&D Expenditure', value: '~2.3%', change: 'of Revenue', positive: true, period: 'FY 2024-25' },
];

const governanceItems = [
  { title: 'Annual Report FY25', desc: 'Complete financial statements, MD&A, and corporate governance report', icon: 'DocumentTextIcon' },
  { title: 'Quarterly Results', desc: 'Q4 FY25 results — PAT ₹513 Cr, Revenue ₹28,339 Cr', icon: 'ChartBarIcon' },
  { title: 'Investor Presentation', desc: 'Comprehensive investor deck with strategy, financials, and outlook', icon: 'PresentationChartBarIcon' },
  { title: 'Corporate Governance', desc: 'Board composition, committees, compliance, and ethics framework', icon: 'ShieldCheckIcon' },
  { title: 'Sustainability Report', desc: 'ESG performance, Harit BHEL initiatives, and SDG alignment', icon: 'GlobeAltIcon' },
  { title: 'Dividend History', desc: 'Consistent dividend track record — BHEL\'s commitment to shareholders', icon: 'BanknotesIcon' },
];

const listings = [
  { exchange: 'BSE', code: '500103', logo: 'BSE' },
  { exchange: 'NSE', code: 'BHEL', logo: 'NSE' },
];

export default function InvestorsSection() {
  const [activeTab, setActiveTab] = useState('financials');

  return (
    <section id="investors" className="py-20 bg-off-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="accent-bar mb-4" />
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <h2 className="text-section-title text-deep-navy mb-3">Investor Relations</h2>
              <p className="text-slate-text text-lg max-w-xl leading-relaxed">
                Transparent financial reporting, consistent governance, and long-term value creation for India's largest engineering enterprise.
              </p>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              {listings.map((l) => (
                <div key={l.exchange} className="bg-white border border-silver rounded-xl px-4 py-2.5 text-center shadow-enterprise">
                  <div className="text-xs text-steel-grey font-semibold">{l.exchange}</div>
                  <div className="text-enterprise-blue font-bold text-sm">{l.code}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="flex gap-2 mb-8 border-b border-silver pb-0">
          {[
            { id: 'financials', label: 'Financial Highlights' },
            { id: 'governance', label: 'Governance & Reports' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-semibold transition-all border-b-2 -mb-px ${
                activeTab === tab.id
                  ? 'border-enterprise-blue text-enterprise-blue' :'border-transparent text-steel-grey hover:text-deep-navy'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Financial Highlights */}
        {activeTab === 'financials' && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {financialHighlights.map((item) => (
                <div key={item.label} className="stat-card p-5">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs text-steel-grey font-medium uppercase tracking-wider">{item.period}</span>
                    <span className={`tag-pill text-xs font-bold ${item.positive ? 'text-success-green bg-emerald-50 border border-emerald-200' : 'text-red-500 bg-red-50 border border-red-200'}`}>
                      {item.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-enterprise-blue mb-1">{item.value}</div>
                  <div className="text-deep-navy font-semibold text-sm">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Disclaimer */}
            <div className="bg-ice-blue/40 border border-sky-blue/20 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <Icon name="InformationCircleIcon" size={18} className="text-enterprise-blue flex-shrink-0 mt-0.5" />
                <p className="text-slate-text text-sm leading-relaxed">
                  All financial data sourced from BHEL's official FY 2024-25 annual results. BHEL is listed on BSE (500103) and NSE (BHEL). For complete financial statements, audit reports, and investor disclosures, visit the official BHEL Investor Relations portal at{' '}
                  <a href="https://www.bhel.com" target="_blank" rel="noopener noreferrer" className="text-enterprise-blue font-semibold hover:underline">
                    www.bhel.com
                  </a>.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Governance & Reports */}
        {activeTab === 'governance' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {governanceItems.map((item) => (
              <div key={item.title} className="achievement-card p-5 cursor-pointer group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-ice-blue rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={item.icon as any} size={20} className="text-enterprise-blue" />
                  </div>
                  <div>
                    <h4 className="font-bold text-deep-navy text-sm mb-1 group-hover:text-enterprise-blue transition-colors">{item.title}</h4>
                    <p className="text-steel-grey text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-enterprise-blue text-xs font-semibold mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  Download PDF
                  <Icon name="ArrowDownTrayIcon" size={13} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Awards & Recognition */}
        <div className="mt-12">
          <h3 className="font-bold text-deep-navy text-xl mb-6 flex items-center gap-2">
            <Icon name="TrophyIcon" size={20} className="text-amber-500" variant="solid" />
            Rankings & Recognition
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { award: 'Maharatna CPSE', body: 'Government of India', year: '2013 onwards', icon: 'StarIcon', color: 'text-amber-500', bg: 'bg-amber-50' },
              { award: 'Navratna to Maharatna', body: 'Highest PSU Honor', year: 'Elevation 2013', icon: 'TrophyIcon', color: 'text-sky-blue', bg: 'bg-sky-50' },
              { award: 'ET500 Ranking', body: 'Economic Times', year: 'FY25', icon: 'ChartBarIcon', color: 'text-success-green', bg: 'bg-emerald-50' },
              { award: 'GreenCo Gold', body: 'CII Certification', year: '7 Plants', icon: 'GlobeAltIcon', color: 'text-success-green', bg: 'bg-emerald-50' },
            ].map((item) => (
              <div key={item.award} className={`achievement-card p-5`}>
                <div className={`w-10 h-10 ${item.bg} rounded-lg flex items-center justify-center mb-3`}>
                  <Icon name={item.icon as any} size={20} className={item.color} variant="solid" />
                </div>
                <div className="font-bold text-deep-navy text-sm mb-1">{item.award}</div>
                <div className="text-steel-grey text-xs mb-1">{item.body}</div>
                <div className={`text-xs font-semibold ${item.color}`}>{item.year}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}