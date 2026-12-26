import React from 'react';

// Smart Buyer AI's result as a picture. The numbers are static text; only the bars
// animate (once, the first time they're seen).
export default function FalsePositiveBars({ compact = false }: { compact?: boolean }) {
  return (
    <figure data-reveal-bars className={`w-full ${compact ? 'max-w-[34rem]' : 'max-w-[46rem]'}`}>
      <figcaption className="text-[0.9375rem] text-muted">False-positive rate</figcaption>
      <p
        className={`mt-2 flex items-center gap-3 font-bold leading-none tracking-[-0.04em] text-ink sm:gap-4 ${
          compact ? 'text-5xl sm:text-6xl' : 'text-5xl sm:text-6xl lg:text-7xl'
        }`}
      >
        <span>85%</span>
        <svg className="h-[0.6em] w-[0.6em] flex-none" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h15M13 5l7 7-7 7" />
        </svg>
        <span className="sr-only">to</span>
        <span className="text-accent">15%</span>
      </p>

      <div className="mt-8 space-y-5" aria-hidden="true">
        <div>
          <p className="text-[0.9375rem] text-muted">Before</p>
          <div className="mt-2 h-2.5 w-full rounded-full">
            <div className="fp-bar h-full w-[85%] rounded-full bg-line-strong" />
          </div>
        </div>
        <div>
          <p className="text-[0.9375rem] text-muted">After</p>
          <div className="mt-2 h-2.5 w-full rounded-full">
            <div className="fp-bar fp-bar-after h-full w-[15%] rounded-full bg-accent" />
          </div>
        </div>
      </div>
    </figure>
  );
}
