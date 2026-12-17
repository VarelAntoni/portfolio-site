import React from 'react';
import { allProjects } from '../data';

export default function ProjectsGallery({ onSelectProject }) {
  return (
    <section id="projects" className="py-16 sm:py-20 md:py-28 border-b border-rule">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-12 items-baseline">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-accent font-semibold block mb-2">
              APPLIED SYSTEMS GALLERY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-ink">
              Architectural Artifacts & Deployments
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm sm:text-base text-ink-muted max-w-xl">
              Visual captures of models, web applications, and analytics prototypes deployed to production environments, test sets, and research challenges.
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {allProjects.map((proj, idx) => (
            <div 
              key={proj.slug || idx}
              onClick={() => onSelectProject && onSelectProject(proj.slug)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && onSelectProject) {
                  e.preventDefault();
                  onSelectProject(proj.slug);
                }
              }}
              className="border border-rule bg-paper-card flex flex-col justify-between hover:border-ink transition-colors duration-300 group shadow-sm cursor-pointer"
            >
              <div>
                {/* Visual Thumbnail */}
                <div className="relative aspect-video overflow-hidden bg-black/5 border-b border-rule">
                  <img 
                    src={proj.thumb} 
                    alt={proj.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-paper/95 border border-rule text-[10px] font-mono text-ink uppercase tracking-wider backdrop-blur-sm">
                    {proj.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-2.5">
                  <h3 className="font-serif text-xl text-ink font-bold group-hover:text-accent transition-colors leading-snug">
                    {proj.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed font-sans line-clamp-3">
                    {proj.desc}
                  </p>
                </div>
              </div>

              {/* Footer Links & Stack */}
              <div className="p-5 pt-0 space-y-4">
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-rule/60">
                  {proj.tech.map((t, tIdx) => (
                    <span key={tIdx} className="tag-mono text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-4 pt-2 border-t border-rule text-xs font-mono">
                  <div className="flex items-center gap-4">
                    {proj.repo && (
                      <a
                        href={proj.repo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-ink-muted hover:text-ink transition-colors flex items-center gap-1"
                      >
                        <span>Source</span>
                        <span>↗</span>
                      </a>
                    )}
                    {proj.demo && (
                      <a
                        href={proj.demo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-accent hover:text-accent-hover font-semibold transition-colors flex items-center gap-1"
                      >
                        <span>Live Demo</span>
                        <span>↗</span>
                      </a>
                    )}
                  </div>
                  <a
                    href={`/projects/${proj.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onSelectProject && onSelectProject(proj.slug);
                    }}
                    className="text-ink hover:text-accent font-semibold transition-colors flex items-center gap-1 ml-auto"
                  >
                    <span>Details</span>
                    <span>→</span>
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
