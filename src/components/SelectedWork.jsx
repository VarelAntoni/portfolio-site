import React, { useState } from 'react';
import { caseStudies } from '../data';

export default function SelectedWork() {
  // First item open by default
  const [openIds, setOpenIds] = useState({ '01': true });

  const toggleItem = (id) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="work" className="py-16 sm:py-20 md:py-28 border-b border-rule">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-10 sm:mb-12 items-baseline">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              01 / SELECTED WORK
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink">
              Production Case Studies
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-sm sm:text-base text-ink-muted max-w-xl">
              An index of commercial and applied AI implementations. Each case study documents the business bottleneck, system architecture, verified screenshots, and outcomes.
            </p>
          </div>
        </div>

        {/* Indexed Ledger List */}
        <div className="border-t border-rule-dark divide-y divide-rule">
          {caseStudies.map((cs) => {
            const isOpen = !!openIds[cs.id];

            return (
              <div 
                key={cs.id} 
                className={`transition-colors duration-200 ${isOpen ? 'bg-paper-subtle/30' : 'hover:bg-paper-subtle/20'}`}
              >
                {/* Ledger Index Row Header */}
                <button
                  type="button"
                  onClick={() => toggleItem(cs.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left py-5 sm:py-6 px-1 sm:px-4 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 group focus:outline-none"
                >
                  <div className="flex items-start md:items-baseline gap-3 sm:gap-6 md:gap-8 flex-1 min-w-0">
                    <span className="font-mono text-xs sm:text-sm text-ink-muted font-semibold w-5 sm:w-6 pt-1 md:pt-0 shrink-0">
                      {cs.id}
                    </span>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1">
                        {cs.clientLogo && (
                          <div className="w-5 h-5 rounded bg-white p-0.5 border border-rule shrink-0 flex items-center justify-center">
                            <img src={cs.clientLogo} alt={cs.client} className="w-full h-full object-contain" />
                          </div>
                        )}
                        <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-ink group-hover:text-accent transition-colors">
                          {cs.title}
                        </h3>
                        <span className="text-xs font-mono text-ink-muted">
                          / {cs.client}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-ink-muted line-clamp-2 md:line-clamp-1 font-sans">
                        {cs.headlineOutcome}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4 sm:gap-6 pl-8 md:pl-0 shrink-0 self-end md:self-auto">
                    <span className="font-mono text-xs text-ink-muted">
                      {cs.year}
                    </span>
                    <span className="font-mono text-[11px] sm:text-xs uppercase px-2.5 py-1 border border-rule group-hover:border-ink transition-colors bg-paper-card">
                      {isOpen ? 'Close -' : 'Detail +'}
                    </span>
                  </div>
                </button>

                {/* Expanded Case Study Drawer */}
                {isOpen && (
                  <div className="px-2 sm:px-6 md:px-10 pb-8 sm:pb-10 pt-2 animate-fade-reveal">
                    <div className="border-t border-rule pt-6 sm:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                      
                      {/* Metric & Media Column */}
                      <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-rule pb-6 lg:pb-0 lg:pr-8 space-y-5">
                        
                        {/* Big Metric Numeral */}
                        <div>
                          <div className="font-serif text-5xl sm:text-6xl text-ink tracking-tight mb-2 tabular-nums">
                            {cs.metricNumeral}
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-ink uppercase tracking-wider mb-1 font-mono">
                            {cs.metricLabel}
                          </div>
                          <p className="text-xs text-ink-muted leading-relaxed font-sans">
                            {cs.metricContext}
                          </p>
                        </div>

                        {/* Real Project Preview Screenshot if available */}
                        {cs.thumb && (
                          <div className="border border-rule bg-paper-card p-2 space-y-1.5 shadow-sm">
                            <div className="aspect-video overflow-hidden bg-black/5 border border-rule">
                              <img 
                                src={cs.thumb} 
                                alt={cs.title} 
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                              />
                            </div>
                            <div className="text-[10px] font-mono text-ink-muted flex items-center justify-between px-1">
                              <span>Production Capture</span>
                              <span>Verified Result</span>
                            </div>
                          </div>
                        )}

                        {/* Stack Tags */}
                        <div className="pt-3 border-t border-rule">
                          <span className="block text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-2">
                            Applied Stack
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {cs.stack.map((tag, tIdx) => (
                              <span key={tIdx} className="tag-mono">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Project External Link if available */}
                        {cs.link && (
                          <div className="pt-3 border-t border-rule">
                            <a
                              href={cs.link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-accent hover:text-accent-hover underline"
                            >
                              <span>View Source / Deployment</span>
                              <span>↗</span>
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Problem / What I Built / Result Narrative */}
                      <div className="lg:col-span-7 space-y-6">
                        <div>
                          <h4 className="text-xs font-mono uppercase tracking-widest text-ink-muted mb-2 font-semibold flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-ink rounded-full"></span>
                            The Problem
                          </h4>
                          <p className="text-sm md:text-base text-ink leading-relaxed">
                            {cs.problem}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-rule">
                          <h4 className="text-xs font-mono uppercase tracking-widest text-ink-muted mb-2 font-semibold flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-ink rounded-full"></span>
                            What I Built
                          </h4>
                          <p className="text-sm md:text-base text-ink leading-relaxed">
                            {cs.whatIBuilt}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-rule">
                          <h4 className="text-xs font-mono uppercase tracking-widest text-accent mb-2 font-semibold flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                            The Result
                          </h4>
                          <p className="text-sm md:text-base text-ink font-medium leading-relaxed bg-accent/5 p-4 border-l-2 border-accent">
                            {cs.result}
                          </p>
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
