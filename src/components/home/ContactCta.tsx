import React from 'react';
import Link from 'next/link';
import { site } from '@/data/site';
import { ArrowRight } from '@/components/Icons';

export default function ContactCta() {
  return (
    <section aria-labelledby="cta-heading" className="container-page mt-24 md:mt-32">
      <div data-reveal className="max-w-2xl">
        <h2 id="cta-heading" className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-[2.5rem] sm:leading-tight">
          Hiring, or building something interesting?
        </h2>
        <p className="mt-4 text-lg text-muted">
          Send me an email and tell me about it. I&apos;d like to hear what you&apos;re working on.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={`mailto:${site.email}`} className="btn btn-primary">
            Email me
          </a>
          <Link href="/contact" className="link font-semibold text-accent">
            Other ways to reach me
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
