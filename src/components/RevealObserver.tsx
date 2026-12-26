"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const SELECTOR = '[data-reveal], [data-reveal-proof], [data-reveal-bars]';

// One IntersectionObserver for the whole site. Elements marked with a data-reveal
// attribute get `is-visible` the first time they enter the screen; the CSS in
// globals.css does the rest. It re-scans after each client-side page change.
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.classList.contains('is-visible'),
    );

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
