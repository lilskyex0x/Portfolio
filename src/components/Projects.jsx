import { projects } from '../data/portfolio';

const gradients = [
  'from-cyan-500/20 via-transparent to-transparent',
  'from-amber-500/20 via-transparent to-transparent',
  'from-violet-500/20 via-transparent to-transparent',
];

export default function Projects() {
  return (
    <section id="projects" className="border-t border-border lg:pl-20">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-label">02 — Selected Work</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
              Featured projects
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-500">
            Swipe to explore → Full-stack apps, ML pipelines, and data platforms.
          </p>
        </div>

        <div className="mt-12 -mx-5 flex gap-5 overflow-x-auto px-5 pb-4 hide-scrollbar md:-mx-10 md:px-10 lg:-mx-14 lg:px-14">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className="project-card w-[85vw] sm:w-[420px] lg:w-[480px]"
            >
              <div className={`relative h-48 bg-gradient-to-br ${gradients[i % 3]}`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-mono text-7xl font-bold text-white/[0.04]">
                    {String(project.id).padStart(2, '0')}
                  </span>
                </div>
                <div className="absolute bottom-4 left-5 font-mono text-xs text-accent">
                  PROJECT_{String(project.id).padStart(2, '0')}
                </div>
              </div>

              <div className="p-6 md:p-8">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-6 border-t border-border pt-5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-mono text-xs text-accent transition-colors hover:text-white"
                  >
                    LIVE DEMO
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-mono text-xs text-zinc-500 transition-colors hover:text-white"
                  >
                    GITHUB
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
