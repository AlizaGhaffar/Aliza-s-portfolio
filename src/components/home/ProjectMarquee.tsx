"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Project } from '@/data/projects';
import ProjectVisual from '@/components/ProjectVisual';

// Three copies keep the loop seamless on very wide screens. Only the first one is
// real content; the others are hidden from screen readers and the Tab key.
const COPIES = [0, 1, 2];

// A slow, endless row of the projects that are not in the carousel. It is a CSS
// animation, stops on hover or keyboard focus, and has a pause button. With reduced
// motion it becomes a normal row that scrolls sideways.
export default function ProjectMarquee({ projects }: { projects: Project[] }) {
  const [paused, setPaused] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  // No reason to keep it moving while nobody can see it.
  useEffect(() => {
    const row = rowRef.current;
    if (!row || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => row.classList.toggle('is-offscreen', !entry.isIntersecting),
      { rootMargin: '-80px 0px 0px' }, // the sticky header covers this strip
    );
    observer.observe(row);
    return () => observer.disconnect();
  }, [paused]);

  return (
    <div className="mt-16 md:mt-20">
      <div className="container-page flex items-center justify-between gap-6">
        <h3 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]">More projects</h3>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Play the moving row of projects' : 'Pause the moving row of projects'}
          className="marquee-toggle btn-motion flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {paused ? <path d="M7 4.5v15l13-7.5z" /> : <path d="M6 4.5h4v15H6zM14 4.5h4v15h-4z" />}
          </svg>
        </button>
      </div>

      <div ref={rowRef} className={`marquee mt-6 md:mt-8 ${paused ? 'is-paused' : ''}`}>
        <div className="marquee-track">
          {COPIES.map((copy) => (
            <ul key={copy} className="marquee-group" aria-hidden={copy > 0 || undefined}>
              {projects.map((project) => (
                <li key={project.slug} className="w-[17rem] flex-none sm:w-[22rem]">
                  <Link
                    href={`/projects/${project.slug}`}
                    tabIndex={copy > 0 ? -1 : undefined}
                    className="project-card group block h-full overflow-hidden rounded-2xl border border-line bg-surface"
                  >
                    <div className="aspect-[16/10]">
                      <ProjectVisual project={project} eager />
                    </div>
                    <p className="truncate px-5 py-4 font-semibold text-ink transition-colors duration-fast group-hover:text-accent">
                      {project.title}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
