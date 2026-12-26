import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckIcon } from '@/components/Icons';
import HeroRobot from './HeroRobot';

const steps = [
  'Request understood: AC repair, tomorrow morning',
  'Providers matched and ranked',
  'Time and price worked out',
  'Demo booking ready',
];

// A static illustration of Digital Mazdoor's pipeline. Plain HTML and CSS: no API
// calls and nothing to type into. Every step shows from the start and only its
// check mark animates, so the card's height never changes. The top margin is the robot's seat.
export default function AgentCard() {
  return (
    <figure className="agent-card relative mt-12 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <HeroRobot />
      <figcaption className="text-[0.9375rem] text-muted">Example from Digital Mazdoor</figcaption>
      <blockquote className="mt-3 text-xl font-semibold tracking-[-0.01em] text-ink sm:text-[1.375rem]">
        <span lang="ur-Latn">&ldquo;AC theek karwana hai, kal subah&rdquo;</span>
      </blockquote>

      <hr className="my-6 border-line" />

      <ol className="space-y-4" aria-label="What the agents did">
        {steps.map((step, i) => (
          <li
            key={step}
            className="flex items-start gap-3.5 text-base text-ink sm:text-[1.0625rem]"
          >
            <span
              className="mt-0.5 h-6 w-6 flex-none rounded-full shadow-[inset_0_0_0_2px_rgb(var(--c-line-strong))]"
              aria-hidden="true"
            >
              <span
                className="agent-check flex h-full w-full items-center justify-center rounded-full bg-accent text-bg"
                style={{ '--s': i } as React.CSSProperties}
              >
                <CheckIcon />
              </span>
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
