import { siteConfig } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-border lg:pl-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 font-mono text-xs text-zinc-600 md:flex-row md:px-10 lg:px-14">
        <p>© {new Date().getFullYear()} {siteConfig.name}</p>
        <p>
          Designed with <span className="text-accent">cyan</span> +{' '}
          <span className="text-accent-warm">amber</span>
        </p>
      </div>
    </footer>
  );
}
