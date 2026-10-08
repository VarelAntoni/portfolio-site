import React from 'react';
import { experience, professionalTraining } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-20 md:py-28 border-b border-rule">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-4 border-b border-rule">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              02 / CAREER EXPERIENCE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink">
              Industrial & Commercial Roles
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-ink-muted max-w-md font-sans">
            Chronological engineering track across venture-backed proptech, industrial vision consulting, and telecommunications.
          </p>
        </div>

        {/* Industrial Work Experience List */}
        <div className="divide-y divide-rule border-t border-rule-dark">
          {experience.map((item, idx) => (
            <div key={idx} className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              
              {/* Left Column: Company Logo & Identity */}
              <div className="lg:col-span-4 flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-white p-2 border border-rule shrink-0 flex items-center justify-center overflow-hidden shadow-sm">
                  <img 
                    src={item.logoPng} 
                    alt={item.company} 
                    className="w-full h-full object-contain" 
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-sans font-bold text-lg md:text-xl text-ink">
                      {item.company}
                    </h3>
                    {item.isCurrent && (
                      <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-accent/10 text-accent border border-accent/30 rounded-sm">
                        ● Current
                      </span>
                    )}
                  </div>
                  
                  <div className="text-xs font-mono text-ink-muted">
                    {item.period}
                  </div>
                  <div className="text-xs font-mono text-ink-faint">
                    {item.location}
                  </div>
                </div>
              </div>

              {/* Right Column: Role, Metrics, & Outcomes */}
              <div className="lg:col-span-8 space-y-4">
                <div className="text-base md:text-lg font-semibold text-ink">
                  {item.role}
                </div>

                {/* Highlight Metrics if available */}
                {item.metrics && item.metrics.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.metrics.map((m, mIdx) => (
                      <span 
                        key={mIdx} 
                        className="font-mono text-[11px] font-medium px-2.5 py-0.5 bg-accent/5 text-accent border border-accent/20 rounded-sm"
                      >
                        ↑ {m}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="space-y-2 text-sm md:text-base text-ink-muted">
                  {item.outcomes.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5">
                      <span className="text-accent text-sm mt-0.5 shrink-0 font-mono">-</span>
                      <span className="leading-relaxed text-ink/90">{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Applied Tools */}
                {item.tools && item.tools.length > 0 && (
                  <div className="pt-3 border-t border-rule/60 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mr-1">
                      Stack:
                    </span>
                    {item.tools.map((tool, tIdx) => (
                      <span key={tIdx} className="tag-mono">
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

        {/* Dedicated Section: Professional Training & Accelerators */}
        <div id="training" className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-rule-dark">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
                02.B / PROFESSIONAL TRAINING & ACCELERATORS
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-ink">
                Intensive Programs & Capstones
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted max-w-md font-sans">
              Rigorous machine learning engineering cohorts, data science bootcamps, and verified deployed capstone projects.
            </p>
          </div>

          <div className="divide-y divide-rule border-t border-rule">
            {professionalTraining.map((item, idx) => (
              <div key={idx} className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                
                {/* Left Column: Organization Logo & Identity */}
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-white p-2 border border-rule shrink-0 flex items-center justify-center overflow-hidden shadow-sm">
                    <img 
                      src={item.logoPng} 
                      alt={item.org} 
                      className="w-full h-full object-contain" 
                    />
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-sans font-bold text-lg md:text-xl text-ink">
                      {item.org}
                    </h4>
                    <div className="text-xs font-mono text-ink-muted">
                      {item.period}
                    </div>
                  </div>
                </div>

                {/* Right Column: Role, Capstone & Details */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-base md:text-lg font-semibold text-ink">
                      {item.role}
                    </div>
                    {item.capstone && (
                      <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 bg-accent/10 text-accent border border-accent/25 rounded-sm">
                        ★ Capstone: {item.capstone}
                      </span>
                    )}
                  </div>

                  <p className="text-sm md:text-base text-ink-muted leading-relaxed font-sans">
                    {item.detail}
                  </p>

                  {/* Direct Capstone Links */}
                  {(item.capstoneDemo || item.capstoneRepo) && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {item.capstoneDemo && (
                        <a
                          href={item.capstoneDemo}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-1.5 text-xs font-mono border border-rule bg-paper-card text-ink hover:border-ink hover:text-accent transition-colors inline-flex items-center gap-1.5 shadow-sm font-medium"
                        >
                          <span>Live Capstone Demo</span>
                          <span>↗</span>
                        </a>
                      )}
                      {item.capstoneRepo && (
                        <a
                          href={item.capstoneRepo}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3.5 py-1.5 text-xs font-mono border border-rule bg-paper-card text-ink hover:border-ink hover:text-accent transition-colors inline-flex items-center gap-1.5 shadow-sm font-medium"
                        >
                          <span>Capstone Code</span>
                          <span>↗</span>
                        </a>
                      )}
                    </div>
                  )}

                  {/* Applied Tools / Stack */}
                  {item.tools && item.tools.length > 0 && (
                    <div className="pt-3 border-t border-rule/60 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mr-1">
                        Stack:
                      </span>
                      {item.tools.map((tool, tIdx) => (
                        <span key={tIdx} className="tag-mono">
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
