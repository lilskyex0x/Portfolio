import { skills, siteConfig } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="border-t border-border lg:pl-20">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-14">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="section-label">01 — About</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
              The person behind<br />
              <span className="text-zinc-500">the code.</span>
            </h2>
          </div>
          <div className="hidden h-px flex-1 bg-gradient-to-r from-border to-transparent md:block" />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3 space-y-6 text-zinc-400 leading-relaxed">
            <div className="flex items-start gap-6">
              <div className="hidden shrink-0 overflow-hidden rounded-2xl border border-border sm:block sm:h-28 sm:w-28">
                <img
                  src={siteConfig.profileImage}
                  alt={siteConfig.name}
                  className="h-full w-full scale-x-[-1.1] scale-y-110 object-cover object-[42%_18%]"
                />
              </div>
              <p className="text-lg text-zinc-300">
                I&apos;m {siteConfig.name}, a Full-Stack Software Engineer and Data Scientist with over six years
                of experience at the intersection of software and intelligence.
              </p>
            </div>
            <p>
              From designing RESTful APIs to training deep learning models, I operate across
              every layer of the stack. My work spans fintech dashboards, NLP pipelines, and
              ML-powered recommendation systems that serve millions of users.
            </p>
            <p>
              I believe the best products emerge when engineering rigor meets thoughtful
              design — and I bring both to every project I touch.
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="bento-cell p-6 md:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">Stack</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="bento-cell p-5">
                <span className="font-mono text-2xl font-bold text-accent">94%</span>
                <p className="mt-1 text-xs text-zinc-500">Model accuracy avg.</p>
              </div>
              <div className="bento-cell p-5">
                <span className="font-mono text-2xl font-bold text-accent-warm">2M+</span>
                <p className="mt-1 text-xs text-zinc-500">Users served</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
