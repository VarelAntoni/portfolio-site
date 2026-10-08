import React, { useState, useEffect } from 'react';
import { profile } from '../data';

export default function Header({ isDark, setIsDark }) {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const options = {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        };
        const formatter = new Intl.DateTimeFormat([], options);
        setTimeStr(`${formatter.format(now)} WIB`);
      } catch {
        setTimeStr('Jakarta (UTC+7)');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b border-rule bg-paper sticky top-0 z-40 transition-colors">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-3 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        
        {/* Left: Identity & Live 99 Group Tag */}
        <div className="flex items-center gap-3">
          <a href="#" className="font-sans font-bold text-ink hover:text-accent tracking-tight text-sm uppercase transition-colors">
            {profile.name}
          </a>
          <span className="hidden sm:inline-block text-ink-muted/40">•</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-ink-muted">
            <img src="/assets/company/99.png" alt="99 Group" className="w-3.5 h-3.5 object-contain rounded-sm inline-block" />
            AI Engineer @ 99 Group
          </span>
        </div>

        {/* Center / Right: Time, Theme Toggle, & Navigation */}
        <div className="flex items-center gap-4 sm:gap-6">
          {timeStr && (
            <span className="hidden md:inline-block text-ink-muted tabular-nums">
              JAKARTA {timeStr}
            </span>
          )}

          {/* Clean Editorial Theme Switcher */}
          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            className="px-2.5 py-1 border border-rule bg-paper-subtle hover:border-ink transition-colors text-[11px] uppercase tracking-wider text-ink flex items-center gap-1"
            title="Toggle Paper / Dark Ink theme"
          >
            <span>{isDark ? '☼ Light Paper' : '☾ Dark Ink'}</span>
          </button>

          <nav className="flex items-center gap-4 sm:gap-5 text-[11px] sm:text-[12px] uppercase tracking-wider text-ink">
            <a href="#work" className="hover:text-accent transition-colors">
              Work
            </a>
            <a href="#experience" className="hover:text-accent transition-colors">
              Experience
            </a>
            <a href="#training" className="hidden md:inline-block hover:text-accent transition-colors">
              Training
            </a>
            <a href="#projects" className="hidden sm:inline-block hover:text-accent transition-colors">
              Projects
            </a>
            <a href="#awards" className="hidden lg:inline-block hover:text-accent transition-colors">
              Awards
            </a>
            <a href="#contact" className="hover:text-accent transition-colors">
              Contact
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:text-accent-hover font-semibold inline-flex items-center gap-0.5"
            >
              CV ↗
            </a>
          </nav>
        </div>

      </div>
    </header>
  );
}
