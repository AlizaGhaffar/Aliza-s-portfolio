import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckIcon } from '@/components/Icons';

const steps = [
  'Request understood: AC repair, tomorrow morning',
  'Providers matched and ranked',
  'Time and price worked out',
  'Demo booking ready',
];

// A static illustration of Digital Mazdoor's pipeline. Plain HTML and CSS: no API
// calls and nothing to type into. Every step is in the DOM from the start (only its
// opacity animates), so the card's height never changes.
export default function AgentCard() {
  return (
    <figure className="agent-card rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <figcaption className="text-[0.9375rem] text-muted">Example from Digital Mazdoor</figcaption>
      <blockquote className="mt-3 text-xl font-semibold tracking-[-0.01em] text-ink sm:text-[1.375rem]">
        <span lang="ur-Latn">&ldquo;AC theek karwana hai, kal subah&rdquo;</span>
      </blockquote>

      <hr className="my-6 border-line" />

      <ol className="space-y-4" aria-label="What the agents did">
        {steps.map((step, i) => (
          <li
            key={step}
            className="agent-step flex items-start gap-3.5 text-base text-ink sm:text-[1.0625rem]"
            style={{ '--s': i } as React.CSSProperties}
          >
            <span
              className="agent-check mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-accent text-bg"
              style={{ '--s': i } as React.CSSProperties}
              aria-hidden="true"
            >
              <CheckIcon />
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <Link
        href="/projects/digital-mazdoor"
        className="agent-link link mt-7 font-semibold text-accent"
      >
        See how it works
        <ArrowRight />
      </Link>
    </figure>
  );
}
