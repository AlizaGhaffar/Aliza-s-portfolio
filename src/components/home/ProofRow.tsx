import React from 'react';

const proof = [
  { title: 'Winner', detail: 'NASA Space Apps Challenge Karachi 2026' },
  { title: '12th of 200+ teams', detail: 'Karachi Region, AI Seekho 2026' },
  { title: 'Used by real users', detail: 'Smart Buyer AI' },
];

export default function ProofRow() {
  return (
    <section aria-label="Highlights" className="container-page">
      <div data-reveal-proof className="relative">
        <span className="proof-line absolute inset-x-0 top-0 h-px bg-line" aria-hidden="true" />
        <ul className="grid sm:grid-cols-3">
          {proof.map((item, i) => (
            <li
              key={item.title}
              className={`proof-item px-0 py-6 sm:py-7 ${
                i > 0 ? 'border-t border-line sm:border-l sm:border-t-0 sm:pl-6 lg:pl-10' : ''
              } ${i < proof.length - 1 ? 'sm:pr-6' : ''}`}
              style={{ '--i': i } as React.CSSProperties}
            >
              <p className="text-lg font-bold text-ink sm:text-xl">{item.title}</p>
              <p className="mt-1 text-muted">{item.detail}</p>
            </li>
          ))}
        </ul>
        <span
          className="proof-line proof-line-bottom absolute inset-x-0 bottom-0 h-px bg-line"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
