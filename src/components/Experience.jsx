import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="border-t border-border lg:pl-20">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-14">
        <p className="section-label">03 — Timeline</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
          Where I&apos;ve been
        </h2>

        <div className="mt-16 space-y-0">
          {experience.map((item, i) => {
            const year = item.period.split(' ')[0];
            return (
              <div
                key={item.id}
                className="group grid gap-4 border-t border-border py-10 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-3">
                  <span className="font-mono text-3xl font-bold text-zinc-700 transition-colors duration-300 group-hover:text-accent md:text-4xl">
                    {year}
                  </span>
                  <p className="mt-1 font-mono text-xs text-zinc-600">{item.period}</p>
                </div>

                <div className="md:col-span-9">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <span className="font-mono text-xs text-accent-warm">{item.organization}</span>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>

                {i < experience.length - 1 && (
                  <div className="hidden md:col-span-12 md:block">
                    <div className="ml-[12.5%] h-px w-8 bg-border" />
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
