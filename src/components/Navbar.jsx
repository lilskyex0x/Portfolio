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

export default function Navbar() {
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
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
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

        <span className="font-mono text-[10px] text-zinc-600 [writing-mode:vertical-lr] rotate-180">
          2026
        </span>
      </aside>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-void/90 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <a href="#hero" className="font-mono text-sm font-bold text-accent">
            {siteConfig.initials}<span className="text-zinc-500">/</span>
          </a>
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
