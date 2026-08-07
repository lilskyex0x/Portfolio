import { certifications } from '../data/portfolio';

const typeStyles = {
  certification: 'text-accent border-accent/30 bg-accent/10',
  license: 'text-accent-warm border-accent-warm/30 bg-accent-warm/10',
};

export default function Certifications() {
  return (
    <section id="certifications" className="border-t border-border bg-surface/30 lg:pl-20">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 lg:px-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-label">04 — Credentials</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
              Licenses &amp; Certifications
            </h2>
          </div>
          <p className="max-w-sm text-sm text-zinc-500">
            Professional credentials validating expertise across cloud, data, and AI.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((item) => (
            <article key={item.id} className="bento-cell glow-border group flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${typeStyles[item.type]}`}
                >
                  {item.type}
                </span>
                <span className="font-mono text-xs text-zinc-600">{item.date}</span>
              </div>

              <h3 className="mt-4 text-base font-semibold leading-snug text-white transition-colors group-hover:text-accent">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-accent-warm">{item.issuer}</p>

              {item.credentialId && (
                <p className="mt-4 font-mono text-[11px] text-zinc-600">
                  ID: <span className="text-zinc-500">{item.credentialId}</span>
                </p>
              )}

              {item.expires && (
                <p className="mt-1 font-mono text-[11px] text-zinc-600">
                  Expires: <span className="text-zinc-500">{item.expires}</span>
                </p>
              )}

              {item.verifyUrl && (
                <a
                  href={item.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 font-mono text-xs text-zinc-500 transition-colors hover:text-accent"
                >
                  VERIFY
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
