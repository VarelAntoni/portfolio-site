import React from 'react';
import { certifications } from '../data';
import { Icon } from '@iconify/react';

export default function Credentials() {
  return (
    <section id="credentials" className="py-16 sm:py-20 md:py-28 border-b border-rule">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-12 items-baseline">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              04 / CREDENTIALS & CERTIFICATIONS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink">
              Verified Industry Licenses
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm sm:text-base text-ink-muted max-w-xl">
              Verified certifications across McKinsey & Company, Coursera, enterprise data science, and analytics ecosystems.
            </p>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 border-t border-rule-dark pt-8">
          {certifications.map((cert, idx) => (
            <div 
              key={idx} 
              className="p-4 border border-rule bg-paper-card flex flex-col justify-between hover:border-ink transition-colors shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-white border border-rule flex items-center justify-center text-ink text-base overflow-hidden p-1 shadow-sm">
                    {cert.logo ? (
                      <img src={cert.logo} alt={cert.issuer} className="w-full h-full object-contain" />
                    ) : (
                      <Icon icon={cert.icon || "mdi:certificate-outline"} className="text-base text-ink" />
                    )}
                  </div>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {cert.year}
                  </span>
                </div>

                <div>
                  <h3 className="font-sans font-bold text-sm text-ink leading-snug">
                    {cert.title}
                  </h3>
                  <div className="text-xs font-mono text-ink-muted mt-1">
                    {cert.issuer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
