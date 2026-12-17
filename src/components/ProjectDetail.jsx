import React, { useState } from 'react';
import { allProjects } from '../data';

export default function ProjectDetail({ project, onBack, onSelectProject }) {
  const [copied, setCopied] = useState(false);

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? allProjects[currentIdx - 1] : null;
  const nextProject = currentIdx >= 0 && currentIdx < allProjects.length - 1 ? allProjects[currentIdx + 1] : null;

  const handleCopyUrl = () => {
    const url = `${window.location.origin}/projects/${project.slug}`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="py-10 sm:py-14 md:py-16 border-b border-rule">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">

        {/* Top Breadcrumb & Back */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-rule text-xs font-mono">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-ink hover:text-accent transition-colors uppercase tracking-wider font-semibold"
          >
            <span>←</span>
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-3 text-ink-muted">
            <span className="hidden sm:inline uppercase tracking-widest">
              /projects/{project.slug}
            </span>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="px-2.5 py-1 border border-rule bg-paper-subtle hover:border-ink text-ink transition-colors"
            >
              {copied ? 'Copied URL ✓' : 'Copy Link'}
            </button>
          </div>
        </div>

        {/* Header */}
        <header className="space-y-5">
          <div className="inline-block px-2.5 py-1 bg-paper-subtle border border-rule text-[11px] font-mono uppercase tracking-widest text-accent font-semibold">
            {project.category}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ink font-bold leading-tight">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs sm:text-sm font-mono text-ink-muted pt-1">
            {project.role && (
              <div>
                <span className="uppercase tracking-wider text-ink font-semibold">Role: </span>
                <span>{project.role}</span>
              </div>
            )}
            {project.timeline && (
              <div>
                <span className="uppercase tracking-wider text-ink font-semibold">Timeline: </span>
                <span>{project.timeline}</span>
              </div>
            )}
          </div>

          <p className="text-base sm:text-lg text-ink-muted leading-relaxed font-sans max-w-3xl">
            {project.desc}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono uppercase tracking-wider">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-accent text-white hover:bg-accent-hover transition-colors font-semibold inline-flex items-center gap-1.5"
              >
                <span>Live Demo / Publication</span>
                <span>↗</span>
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 border border-rule bg-paper-subtle text-ink hover:border-ink transition-colors font-semibold inline-flex items-center gap-1.5"
              >
                <span>Source Code</span>
                <span>↗</span>
              </a>
            )}
          </div>
        </header>

        {/* Hero Visual */}
        <div className="border border-rule bg-paper-card p-2 sm:p-3 shadow-sm">
          <div className="aspect-video overflow-hidden bg-black/5">
            <img
              src={project.thumb}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Key Metrics Strip */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border border-rule bg-paper-card p-4 sm:p-5">
            {project.metrics.map((m, idx) => (
              <div
                key={idx}
                className="border-t sm:border-t-0 sm:border-l border-rule sm:first:border-l-0 pt-3 sm:pt-0 sm:pl-4 first:pl-0"
              >
                <div className="font-serif text-2xl sm:text-3xl text-ink font-bold tabular-nums">
                  {m.value}
                </div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Detailed Breakdown */}
        {project.details && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-rule bg-paper-card p-5 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-widest text-accent font-semibold">
                01 / Problem
              </div>
              <p className="text-sm text-ink-muted leading-relaxed font-sans">
                {project.details.problem}
              </p>
            </div>

            <div className="border border-rule bg-paper-card p-5 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-widest text-accent font-semibold">
                02 / Architecture & Build
              </div>
              <p className="text-sm text-ink-muted leading-relaxed font-sans">
                {project.details.architecture}
              </p>
            </div>

            <div className="border border-rule bg-paper-card p-5 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-widest text-accent font-semibold">
                03 / Result & Impact
              </div>
              <p className="text-sm text-ink-muted leading-relaxed font-sans">
                {project.details.outcome}
              </p>
            </div>
          </div>
        )}

        {/* Tech Stack */}
        <div className="border border-rule bg-paper-subtle p-5 space-y-3">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-muted font-semibold">
            Technologies Applied
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t, idx) => (
              <span key={idx} className="tag-mono text-xs">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Prev/Next Navigation */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 border-t border-rule text-xs font-mono">
          {prevProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.slug)}
              className="text-left border border-rule bg-paper-card px-4 py-3 hover:border-ink transition-colors"
            >
              <span className="text-[10px] uppercase tracking-widest text-ink-muted block">
                ← Previous Project
              </span>
              <span className="text-ink font-semibold mt-0.5 block">
                {prevProject.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject.slug)}
              className="text-right border border-rule bg-paper-card px-4 py-3 hover:border-ink transition-colors"
            >
              <span className="text-[10px] uppercase tracking-widest text-ink-muted block">
                Next Project →
              </span>
              <span className="text-ink font-semibold mt-0.5 block">
                {nextProject.title}
              </span>
            </button>
          )}
        </div>

      </div>
    </article>
  );
}
