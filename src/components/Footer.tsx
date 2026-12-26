import React from 'react';
import { site } from '@/data/site';

const links = [
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'LinkedIn', href: site.linkedin, external: true },
  { label: 'GitHub', href: site.github, external: true },
  { label: 'CV', href: site.cv, download: site.cvFileName },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line md:mt-32">
      {/* Extra bottom padding on small screens keeps the chat button off the links. */}
      <div className="container-page grid gap-10 pb-28 pt-12 md:grid-cols-[1.4fr_1fr] md:items-end md:pb-14 md:pt-16">
        <div className="max-w-md">
          <p className="text-xl font-bold tracking-[-0.02em] text-ink">{site.name}</p>
          <p className="mt-3 text-muted">
            AI student and developer in Karachi. If you&apos;re hiring or building something interesting, write to me.
          </p>
        </div>
        <div className="md:text-right">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 md:justify-end">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="link text-ink hover:text-accent transition-colors duration-fast"
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(link.download ? { download: link.download } : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.9375rem] text-subtle">&copy; 2026 Aliza Ghaffar</p>
        </div>
      </div>
    </footer>
  );
}
