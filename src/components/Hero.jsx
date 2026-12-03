import { useState, useEffect } from 'react';
import { siteConfig } from '../data/portfolio';

const words = ['engineer', 'developer', 'builder', 'programmer', 'gamer'];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIdx((i) => (i + 1) % words.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen pt-20 lg:pl-20 lg:pt-0">
      <div className="pointer-events-none absolute inset-0 noise" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full bg-accent-warm/5 blur-[100px]" />

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-5 py-16 md:px-10 lg:px-14">
        <div className="grid w-full gap-4 md:grid-cols-12 md:grid-rows-[auto_auto_auto] md:gap-5">
          {/* Main headline cell */}
          <div className="bento-cell glow-border md:col-span-8 md:row-span-2 p-8 md:p-12 lg:p-14">
            <p className="section-label opacity-0 animate-fade-in">OPEN TO INTERNSHIPS · JUL 2027</p>
            <h1 className="mt-6 opacity-0 animate-slide-up delay-100 text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              {siteConfig.name}
              <br />
              <span className="text-zinc-500">is a </span>
              <span
                className={`text-gradient inline-block transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}
              >
                {words[wordIdx]}
              </span>
            </h1>
            <p className="opacity-0 animate-slide-up delay-300 mt-8 max-w-lg text-lg leading-relaxed text-zinc-400">
              Software Engineering student in Bangkok who loves turning ideas into working products, from computer vision and IoT to LLM apps. I test what I build and I'm always learning.
            </p>
            <div className="opacity-0 animate-slide-up delay-400 mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="btn-cyan">
                View Projects
                <span aria-hidden="true">→</span>
              </a>
              <a href="#contact" className="btn-ghost">
                Contact Me
              </a>
            </div>
          </div>

          {/* Profile bento */}
          <div className="bento-cell opacity-0 animate-slide-up delay-200 md:col-span-4 flex flex-col items-center justify-center p-6 md:p-8">
            <div className="relative mx-auto">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-accent/30 to-accent-warm/20 blur-lg animate-float" />
              <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-accent/30 ring-4 ring-accent/10 md:h-48 md:w-48">
                <img
                  src={siteConfig.profileImage}
                  alt={`Portrait of ${siteConfig.name}`}
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
            </div>
            <p className="mt-5 w-full text-center font-mono text-xs text-zinc-500">{siteConfig.role}</p>
          </div>

          {/* Stat cells */}
          {[
            { value: '5+', label: 'Years', delay: 'delay-300' },
            { value: '30+', label: 'Projects', delay: 'delay-400' },
            { value: '3', label: 'ML Models', delay: 'delay-500' },
            { value: '∞', label: 'Coffee', delay: 'delay-600' },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`bento-cell opacity-0 animate-slide-up ${stat.delay} md:col-span-3 p-6 text-center`}
            >
              <span className="text-3xl font-bold text-white md:text-4xl">{stat.value}</span>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-zinc-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
