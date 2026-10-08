import React from 'react';
import { competitionsAndLeadership } from '../data';

export default function LeadershipCompetitions() {
  const awards = competitionsAndLeadership.filter(c => c.type === 'Award' || c.type === 'Competition');
  const orgs = competitionsAndLeadership.filter(c => c.type === 'Leadership' || c.type === 'Organization');

  return (
    <section id="awards" className="py-16 sm:py-20 md:py-28 border-b border-rule">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-12 items-baseline">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              03 / HONORS & LEADERSHIP
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink">
              Competitions & Initiatives
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm sm:text-base text-ink-muted max-w-xl">
              1st place national business plan victories, national AI competition finalist status, and organizational development leadership.
            </p>
          </div>
        </div>

        {/* 2-Column Split: Awards on Left, Organizations on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-t border-rule-dark pt-8">
          
          {/* Awards & Competition Wins */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-mono uppercase tracking-wider text-ink-muted pb-2 border-b border-rule font-semibold">
              Competition Honors ({awards.length})
            </div>

            <div className="divide-y divide-rule">
              {awards.map((item, idx) => (
                <div key={idx} className="py-4 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 border border-rule bg-paper-card text-accent font-semibold">
                      ★ {item.title}
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="font-sans font-bold text-base text-ink pt-1">
                    {item.event}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Organizations with Organization Logos */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-mono uppercase tracking-wider text-ink-muted pb-2 border-b border-rule font-semibold">
              Organization & Leadership ({orgs.length})
            </div>

            <div className="divide-y divide-rule">
              {orgs.map((item, idx) => (
                <div key={idx} className="py-3.5 flex items-start gap-3.5">
                  {/* Organization Logo */}
                  {item.logo ? (
                    <div className="w-10 h-10 rounded-lg bg-white p-1 border border-rule shrink-0 flex items-center justify-center overflow-hidden shadow-sm">
                      <img src={item.logo} alt={item.event} className="w-full h-full object-contain" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-paper-subtle border border-rule shrink-0 flex items-center justify-center font-mono text-xs text-ink-muted">
                      ORG
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-sans font-bold text-sm text-ink truncate">
                        {item.title}
                      </h4>
                      <span className="font-mono text-[11px] text-ink-muted shrink-0">
                        {item.year}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-ink-muted truncate">
                      {item.event}
                    </div>

                    <p className="text-xs text-ink-muted/90 line-clamp-2 mt-1">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
