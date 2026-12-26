import React from 'react';
import type { Project } from '@/data/projects';

// Thumbnails are real screenshots or demo frames set in one shared layout, stored as
// public/thumbnails/<slug>.webp. Featured projects also have a square version, used
// where the slide's picture sits beside the text.
// `eager` is for the sliding row: lazy images there would pop in as cards slide into view.
export default function ProjectVisual({ project, eager = false }: { project: Project; eager?: boolean }) {
  const src = `/thumbnails/${project.slug}`;
  return (
    <div className="project-media relative aspect-[16/10] w-full overflow-hidden bg-surface-2 lg:aspect-auto lg:h-full">
      <picture>
        {project.featured && <source media="(min-width: 1024px)" srcSet={`${src}-square.webp`} />}
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP with an art-directed square version */}
        <img
          src={`${src}.webp`}
          alt={`Preview of ${project.title}`}
          width={1280}
          height={800}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-left-top"
        />
      </picture>
    </div>
  );
}
