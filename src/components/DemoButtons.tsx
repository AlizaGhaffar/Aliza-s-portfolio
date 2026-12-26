import React from 'react';
import type { Project } from '@/data/projects';
import { ExternalIcon, GitHubIcon, PlayIcon } from './Icons';

type Props = {
  project: Project;
  /** Where "Watch Demo" points: the on-page player (#demo) or the project page. */
  watchHref?: string;
  size?: 'sm' | 'md';
};

// Live Demo first, then Watch Demo, then GitHub. A button only appears when its link
// exists, so there are never empty or disabled buttons.
export default function DemoButtons({ project, watchHref, size = 'md' }: Props) {
  const sm = size === 'sm' ? 'btn-sm' : '';
  const hasLive = Boolean(project.liveUrl);

  return (
    <div className="relative z-10 flex flex-wrap items-center gap-3">
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`btn btn-primary ${sm}`}>
          Live Demo
          <ExternalIcon />
          <span className="sr-only">: {project.title} (opens in a new tab)</span>
        </a>
      )}
      {project.youtube && (
        <a
          href={watchHref ?? project.youtube.url}
          {...(watchHref ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
          className={`btn ${hasLive ? 'btn-secondary' : 'btn-primary'} ${sm}`}
        >
          <PlayIcon />
          Watch Demo
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn btn-secondary ${sm}`}
      >
        <GitHubIcon className="h-4 w-4" />
        GitHub
        <span className="sr-only">: {project.title} source code (opens in a new tab)</span>
      </a>
    </div>
  );
}
