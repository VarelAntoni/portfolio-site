import React from 'react';
import { profile, keyMetrics } from '../data';

export default function Hero() {
  return (
    <section className="pt-10 sm:pt-14 md:pt-20 pb-16 border-b border-rule">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Editorial Subheader Meta */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 text-xs font-mono uppercase tracking-widest text-ink-muted mb-8 pb-3 border-b border-rule">
          <span>00 / PROSPECTUS & INTENT</span>
          <span className="text-[11px] sm:text-xs">JAKARTA, ID • AI ENGINEER (GRADUATE TRAINEE)</span>
        </div>

        {/* 12-Column Grid: Left Column Scrolls with Content & 2 Boxes; Right Photo Card is Sticky */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column (Moves / Scrolls Naturally with Content & 2 Boxes) */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            {/* Primary Statement Block */}
            <div className="space-y-6">
              <h1 className="font-serif text-[2.25rem] sm:text-[3.25rem] md:text-[4rem] lg:text-[4.25rem] leading-[1.04] text-ink tracking-tight">
                I build AI systems that move <br className="block" />
                <span className="italic font-normal text-accent">business numbers.</span>
              </h1>
              
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl font-sans">
                {profile.summary}
              </p>

              {/* Direct Action Links */}
              <div className="pt-4 border-t border-rule flex flex-wrap items-center gap-3 text-sm font-sans">
                <a
                  href={`mailto:${profile.email}`}
                  className="px-4 py-2 border border-rule bg-paper-subtle text-ink hover:border-ink hover:text-accent transition-colors font-medium text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <span>Email ({profile.email})</span>
                  <span>↗</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 border border-rule bg-paper-subtle text-ink hover:border-ink hover:text-accent transition-colors font-medium text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <span>LinkedIn</span>
                  <span>↗</span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 border border-rule bg-paper-subtle text-ink hover:border-ink hover:text-accent transition-colors font-medium text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <span>GitHub</span>
                  <span>↗</span>
                </a>
                <a
                  href={profile.cv}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 border border-accent bg-accent/10 text-accent hover:bg-accent hover:text-white transition-colors font-semibold text-xs font-mono uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <span>Resume (PDF)</span>
                  <span>↓</span>
                </a>
              </div>

              {/* Status Indicator Footnote */}
              <div className="pt-2 flex items-center gap-2 text-[11px] font-mono text-ink-muted">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Available for high-impact AI Engineering roles</span>
              </div>
            </div>

            {/* Box 1: Verified Outcome Indicators Ledger Strip (Now on Left) */}
            <div className="border border-rule bg-paper-card p-4 sm:p-5 shadow-sm space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-ink-muted pb-2 border-b border-rule flex items-center justify-between">
                <span>VERIFIED OUTCOME INDICATORS</span>
                <span className="text-[10px] text-accent font-semibold">PROD & IMPACT</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {keyMetrics.map((km, idx) => (
                  <div key={idx} className="border-t sm:border-t-0 sm:border-l border-rule sm:first:border-l-0 pt-3 sm:pt-0 sm:pl-3 first:pl-0">
                    <div className="font-serif text-3xl sm:text-4xl text-ink tracking-tight mb-1 tabular-nums">
                      {km.numeral}
                    </div>
                    <div className="text-xs font-medium text-ink leading-snug mb-0.5">
                      {km.label}
                    </div>
                    <div className="text-[10px] font-mono text-ink-muted">
                      {km.subtext}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Box 2: Deployed Engineering Capabilities Dossier (Now on Left) */}
            <div className="border border-rule bg-paper-card p-4 sm:p-5 shadow-sm text-xs font-mono space-y-3">
              <div className="text-[10px] uppercase tracking-wider text-ink-muted pb-2 border-b border-rule flex items-center justify-between">
                <span>DEPLOYED ENGINEERING CAPABILITIES</span>
                <span className="text-[10px] text-ink-muted">CORE SPECIALIZATIONS</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-[11px] text-ink">
                <div className="p-3 bg-paper-subtle border border-rule space-y-1">
                  <div className="flex items-center gap-1.5 text-accent font-bold">
                    <span>01</span>
                    <span className="text-[10px] uppercase tracking-wider text-ink font-semibold">Autonomous Voice</span>
                  </div>
                  <p className="text-[11px] text-ink-muted leading-relaxed font-sans">
                    Realtime voice sales agents, VAD integration, low-latency LLM orchestration (2.9x interest conversion).
                  </p>
                </div>
                <div className="p-3 bg-paper-subtle border border-rule space-y-1">
                  <div className="flex items-center gap-1.5 text-accent font-bold">
                    <span>02</span>
                    <span className="text-[10px] uppercase tracking-wider text-ink font-semibold">Content & RAG</span>
                  </div>
                  <p className="text-[11px] text-ink-muted leading-relaxed font-sans">
                    Production RAG assistants (LangChain, LangGraph, ChromaDB, AWS Amplify, SQL guardrails) and automated SEO content engines (+98% organic clicks).
                  </p>
                </div>
                <div className="p-3 bg-paper-subtle border border-rule space-y-1">
                  <div className="flex items-center gap-1.5 text-accent font-bold">
                    <span>03</span>
                    <span className="text-[10px] uppercase tracking-wider text-ink font-semibold">Computer Vision</span>
                  </div>
                  <p className="text-[11px] text-ink-muted leading-relaxed font-sans">
                    Dockerized YOLO Pose + ROI cycle-time tracking, custom PyTorch architectures, and spatio-temporal classification (95.68% accuracy).
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Editorial Portrait Photo Card (Sticky within Hero Section) */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 self-start space-y-3">
            <div className="border border-rule bg-paper-card p-3 sm:p-4 shadow-sm space-y-3">
              {/* Photo Frame */}
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-subtle border border-rule">
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-paper/90 border border-rule text-[10px] font-mono uppercase tracking-wider text-ink backdrop-blur-sm">
                  {profile.location}
                </div>
              </div>

              {/* Photo Caption Ledger */}
              <div className="pt-2 text-xs font-mono space-y-1">
                <div className="flex items-center justify-between text-ink font-semibold">
                  <span className="font-sans text-sm">{profile.name}</span>
                  <span className="text-[10px] text-accent">● ACTIVE</span>
                </div>
                <div className="text-ink-muted text-[11px] leading-snug">
                  AI Engineer @ {profile.company}
                </div>
                <div className="text-ink-muted/80 text-[10px]">
                  {profile.education.school} • GPA {profile.education.gpa}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
