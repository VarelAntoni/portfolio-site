import React, { useState } from 'react';
import { profile } from '../data';

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="contact" className="pt-16 sm:pt-20 md:pt-28 pb-16 bg-paper transition-colors">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-ink-muted mb-8 pb-3 border-b border-rule">
          <span className="text-accent font-semibold">05 / CONTACT & ENGAGEMENT</span>
          <span>JAKARTA, INDONESIA</span>
        </div>

        {/* 12-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 items-start">
          
          <div className="lg:col-span-8 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.05] tracking-tight">
              Available for high-impact <br />
              <span className="italic text-accent">AI engineering</span> challenges.
            </h2>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl font-sans">
              Whether you are hiring for an AI Engineer, scaling voice automation, or evaluating practical production systems-let's discuss what we can build together.
            </p>
          </div>

          <div className="lg:col-span-4 border-l-0 lg:border-l border-rule lg:pl-8 space-y-5">
            
            {/* Primary Email Card with 1-click Copy */}
            <div className="p-4 border border-rule bg-paper-card space-y-2.5 shadow-sm">
              <div className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                Direct Email
              </div>
              <a 
                href={`mailto:${profile.email}`} 
                className="font-mono text-sm sm:text-base font-semibold text-ink hover:text-accent block transition-colors break-all"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="w-full py-2 px-3 border border-rule bg-paper-subtle text-xs font-mono uppercase tracking-wider text-ink hover:border-ink transition-colors flex items-center justify-center gap-2"
              >
                <span>{copied ? '✓ Copied to Clipboard' : 'Copy Email Address'}</span>
              </button>
            </div>

            {/* Direct Links */}
            <div className="space-y-1.5 text-sm font-sans pt-1">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-2 border-b border-rule text-ink hover:text-accent hover:border-accent transition-colors"
              >
                <span>LinkedIn Profile</span>
                <span className="font-mono text-xs">↗</span>
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-2 border-b border-rule text-ink hover:text-accent hover:border-accent transition-colors"
              >
                <span>GitHub Repositories</span>
                <span className="font-mono text-xs">↗</span>
              </a>
              <a
                href={profile.cv}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-2 border-b border-rule text-accent font-semibold hover:text-accent-hover hover:border-accent transition-colors"
              >
                <span>Curriculum Vitae (PDF)</span>
                <span className="font-mono text-xs">↓</span>
              </a>
            </div>

          </div>

        </div>

        {/* Colophon & Print Note */}
        <div className="pt-8 border-t border-rule-dark flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-ink-muted">
          <div>
            Typeset in <span className="text-ink font-serif italic text-sm">Instrument Serif</span>, <span className="text-ink font-medium">Instrument Sans</span>, & <span className="text-ink">IBM Plex Mono</span>.
          </div>
          <div>
            © {new Date().getFullYear()} Muhammad Varel Antoni. AI Engineer @ 99 Group.
          </div>
        </div>

      </div>
    </footer>
  );
}
