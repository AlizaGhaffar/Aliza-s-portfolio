"use client";

import React, { useEffect, useRef } from 'react';

// A vertical line that fills with the accent color as the list scrolls past. Items
// light their dot once the line reaches them. Without JavaScript it is a plain list.
export default function Timeline({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = list.getBoundingClientRect();
      const reached = window.innerHeight * 0.7 - top;
      list.style.setProperty('--progress', String(Math.max(0, Math.min(1, reached / height))));
      Array.from(list.children).forEach((item) => {
        item.classList.toggle('is-reached', (item as HTMLElement).offsetTop + 12 <= reached);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={ref} className="timeline">
      {children}
    </ol>
  );
}

export function TimelineItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="timeline-item" data-reveal>
      <div>{children}</div>
    </li>
  );
}
