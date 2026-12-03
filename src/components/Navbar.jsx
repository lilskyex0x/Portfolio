import { useState, useEffect } from 'react';
import { siteConfig } from '../data/portfolio';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Timeline' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

function ThemeToggle({ theme, onToggle }) {
  const isLight = theme === 'light';
  const label = `Switch to ${isLight ? 'dark' : 'light'} mode`;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={isLight}
      title={label}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-accent bg-accent px-3 text-button-text shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all duration-500 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-void"
    >
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        {isLight ? (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M20.9 13.1A8 8 0 0110.9 3.1a8 8 0 1010 10z" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364-1.414-1.414M7.05 7.05 5.636 5.636m12.728 0L16.95 7.05M7.05 16.95l-1.414 1.414M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        )}
      </svg>
      <span className="font-mono text-[10px] font-bold uppercase tracking-wider lg:hidden">
        {isLight ? 'Dark mode' : 'Light mode'}
      </span>
    </button>
  );
}

export default function Navbar({ theme, onThemeChange }) {
  const [active, setActive] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop side rail */}
      <aside className="fixed left-0 top-0 z-50 hidden h-screen w-20 flex-col items-center justify-between border-r border-border bg-void/80 py-8 backdrop-blur-xl lg:flex">
        <a href="#hero" className="font-mono text-sm font-bold text-accent">
          {siteConfig.initials}
        </a>

        <nav className="flex flex-col items-center gap-6">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="group relative flex items-center"
              aria-label={label}
            >
              <span
                className={`h-2 w-2 rounded-full transition-all duration-500 ${
                  active === id
                    ? 'scale-125 bg-accent shadow-[0_0_12px_rgba(34,211,238,0.6)]'
                    : 'bg-zinc-600 group-hover:bg-zinc-400'
                }`}
              />
              <span className="pointer-events-none absolute left-6 whitespace-nowrap rounded-md border border-border bg-elevated px-2.5 py-1 font-mono text-xs text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100">
                {label}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-5">
          <ThemeToggle theme={theme} onToggle={onThemeChange} />
          <span className="font-mono text-[10px] text-zinc-600 [writing-mode:vertical-lr] rotate-180">
            2026
          </span>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-void/90 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <a href="#hero" className="font-mono text-sm font-bold text-accent">
            {siteConfig.initials}<span className="text-zinc-500">/</span>
          </a>
          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onThemeChange} />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 text-zinc-400 hover:bg-elevated hover:text-white"
              aria-label="Toggle menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-border px-5 py-3">
            {sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2.5 font-mono text-sm transition-colors ${
                  active === id ? 'text-accent' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
