"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { Project } from '@/data/projects';
import ProjectVisual from '@/components/ProjectVisual';
import { ArrowLeft, ArrowRight } from '@/components/Icons';

// CSS scroll-snap does the swiping; this component only tracks which slide is active
// and drives the buttons, indicator and arrow keys. No autoplay, and it never touches
// vertical page scroll.
const slidesOf = (track: HTMLElement | null) =>
  Array.from(track?.children ?? []) as HTMLElement[];

const paddingLeftOf = (track: HTMLElement | null) =>
  track ? parseFloat(getComputedStyle(track).paddingLeft) || 0 : 0;

export default function FeaturedCarousel({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const count = projects.length;


  const goTo = useCallback((index: number) => {
    const track = trackRef.current;
    const target = slidesOf(track)[Math.max(0, Math.min(index, count - 1))];
    if (!track || !target) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: target.offsetLeft - paddingLeftOf(track), behavior: reduce ? 'auto' : 'smooth' });
  }, [count]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= max - 2) {
        setActive(count - 1);
        return;
      }
      const pad = paddingLeftOf(track);
      let best = 0;
      let bestDistance = Infinity;
      slidesOf(track).forEach((slide, i) => {
        const distance = Math.abs(slide.offsetLeft - pad - track.scrollLeft);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update(); // in case the track was scrolled before hydration
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(active - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(count - 1);
    }
  };

  return (
    <section aria-labelledby="featured-heading" className="mt-20 md:mt-28">
      <div data-reveal className="container-page flex items-end justify-between gap-6">
        <h2 id="featured-heading" className="text-3xl font-bold tracking-[-0.03em] text-ink sm:text-[2.5rem]">
          Featured projects
        </h2>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous project"
            aria-controls="featured-track"
            className="btn-motion flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-default disabled:opacity-35 disabled:hover:border-line-strong disabled:hover:text-ink sm:h-12 sm:w-12"
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            disabled={active === count - 1}
            aria-label="Next project"
            aria-controls="featured-track"
            className="btn-motion flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-default disabled:opacity-35 disabled:hover:border-line-strong disabled:hover:text-ink sm:h-12 sm:w-12"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects. Use the left and right arrow keys to move between projects."
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="mt-8 rounded-none focus-visible:outline-offset-[-2px] md:mt-10"
      >
        <ul
          id="featured-track"
          ref={trackRef}
          className="carousel-track featured-track relative flex gap-4 overflow-x-auto pb-1 sm:gap-6"
        >
          {projects.map((project, i) => (
            <li
              key={project.slug}
              className={`carousel-slide featured-slide flex-none ${i === active ? 'is-active' : ''}`}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}: ${project.title}`}
              onFocus={() => i !== active && goTo(i)}
            >
              <article className="carousel-card grid h-full overflow-hidden rounded-2xl border border-line bg-surface md:grid-cols-2">
                <div className="order-2 flex flex-col p-6 sm:p-8 md:order-1 lg:p-12">
                  {project.label && <p className="eyebrow">{project.label}</p>}
                  <h3
                    className={`text-[1.75rem] font-bold leading-tight tracking-[-0.025em] text-ink sm:text-4xl ${
                      project.label ? 'mt-3' : ''
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-md text-[1.0625rem] leading-relaxed text-ink/90">{project.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech">
                    {project.tags.slice(0, 4).map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 md:mt-auto md:pt-8">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="btn btn-primary"
                      tabIndex={i === active ? 0 : -1}
                    >
                      View case study
                      <span className="sr-only">: {project.title}</span>
                    </Link>
                  </div>
                </div>
                <div className="order-1 h-56 sm:h-72 md:order-2 md:h-auto">
                  <ProjectVisual project={project} />
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-page mt-7 flex items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="relative flex h-6 w-24 items-center sm:w-36" role="group" aria-label="Choose a project">
            <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-line" aria-hidden="true" />
            <span
              className="carousel-thumb absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-accent"
              style={{ width: `${100 / count}%`, transform: `translate(${active * 100}%, -50%)` }}
              aria-hidden="true"
            />
            {projects.map((project, i) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${project.title}`}
                aria-current={i === active ? 'true' : undefined}
                className="relative z-10 h-full flex-1 rounded-sm"
              />
            ))}
          </div>
          <p className="whitespace-nowrap text-[0.9375rem] tabular-nums text-muted" aria-live="polite">
            <span className="sr-only">Showing project </span>
            {active + 1} / {count}
          </p>
        </div>
        <Link href="/projects" className="link whitespace-nowrap font-semibold text-accent">
          See all projects
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
