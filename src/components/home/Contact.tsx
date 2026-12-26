import React from 'react';
import { site } from '@/data/site';
import CopyEmail from '@/components/CopyEmail';
import { DownloadIcon, ExternalIcon, GitHubIcon, LinkedInIcon } from '@/components/Icons';

const rows = [
  {
    label: 'LinkedIn',
    value: 'aliza-ghaffar-1487362bb',
    href: site.linkedin,
    icon: <LinkedInIcon className="h-5 w-5" />,
  },
  {
    label: 'GitHub',
    value: 'AlizaGhaffar',
    href: site.github,
    icon: <GitHubIcon className="h-5 w-5" />,
  },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="container-page scroll-mt-28 pt-24 md:pt-32">
      <header data-reveal className="max-w-2xl">
        <h2 id="contact-heading" className="text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl">Contact</h2>
        <p className="mt-5 text-lg text-muted sm:text-xl">
          If you&apos;re hiring or building something interesting, write to me.
        </p>
      </header>

      <div data-reveal className="mt-12 max-w-3xl md:mt-16">
        <div className="border-t border-line py-8">
          <p className="text-[0.9375rem] text-muted">Email</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${site.email}`}
              className="link break-all text-xl font-semibold text-accent sm:text-[1.75rem] sm:tracking-[-0.01em]"
            >
              {site.email}
            </a>
            <CopyEmail email={site.email} />
          </div>
        </div>

        {rows.map((row) => (
          <div key={row.label} className="border-t border-line py-6">
            <p className="text-[0.9375rem] text-muted">{row.label}</p>
            <a
              href={row.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-2 text-lg text-ink hover:text-accent"
            >
              {row.icon}
              {row.value}
              <ExternalIcon />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        ))}

        <div className="border-t border-line py-6">
          <p className="text-[0.9375rem] text-muted">Location</p>
          <p className="mt-2 text-lg text-ink">{site.location}</p>
        </div>

        <div className="border-y border-line py-6">
          <p className="text-[0.9375rem] text-muted">CV</p>
          <a href={site.cv} download={site.cvFileName} className="link mt-2 text-lg text-ink hover:text-accent">
            <DownloadIcon className="h-5 w-5" />
            Download my CV (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
