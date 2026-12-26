import React from 'react';
import type { Project } from '@/data/projects';
import FalsePositiveBars from './FalsePositiveBars';

// The large visual for a project: Smart Buyer AI's result chart, or the frame from
// its demo video. Projects with neither get no visual rather than a placeholder.
export function hasVisual(project: Project) {
  return project.slug === 'smart-buyer-ai' || Boolean(project.youtube);
}

export default function ProjectVisual({ project }: { project: Project }) {
  if (project.slug === 'smart-buyer-ai') {
    return (
      <div className="flex h-full w-full items-center bg-surface-2 p-7 sm:p-10 lg:p-12">
        <FalsePositiveBars compact />
      </div>
    );
  }

  if (project.youtube) {
    return (
      <div className="project-media relative h-full min-h-[14rem] w-full overflow-hidden bg-surface-2">
        {/* eslint-disable-next-line @next/next/no-img-element -- small, already optimized YouTube thumbnail */}
        <img
          src={`https://i.ytimg.com/vi/${project.youtube.id}/hqdefault.jpg`}
          alt={`Frame from the ${project.title} demo video`}
          width={480}
          height={360}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }

  return null;
}
