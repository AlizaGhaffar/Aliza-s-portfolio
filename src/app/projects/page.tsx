import React from 'react';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { pageMeta } from '@/lib/meta';
import DemoButtons from '@/components/DemoButtons';
import { ArrowRight } from '@/components/Icons';

export const metadata = pageMeta({
  title: 'Projects',
  description:
    'Eight projects by Aliza Ghaffar: AI agents, multi-agent pipelines, RAG chatbots and full-stack apps, starting with Smart Buyer AI.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <div className="container-page pt-10 md:pt-16">
      <header data-reveal className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl">Projects</h1>
        <p className="mt-4 text-lg text-muted">
          Agents, pipelines and full-stack apps I&apos;ve built. Each one links to a page with more detail.
        </p>
      </header>

      <ul data-reveal className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <article className="project-card group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-6 sm:p-8">
              {(project.label || project.team) && (
                <p className={project.label ? 'eyebrow' : 'text-[0.9375rem] font-semibold text-muted'}>
                  {project.label ?? 'Team project'}
                </p>
              )}
              <h2
                className={`text-2xl font-bold leading-tight tracking-[-0.02em] text-ink ${
                  project.label || project.team ? 'mt-2' : ''
                }`}
              >
                {/* The title link covers the whole card; the buttons sit above it. */}
                <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
                  {project.title}
                </Link>
              </h2>
              <p className="mt-3 text-ink/90">{project.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech">
                {project.tags.slice(0, 4).map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                <DemoButtons project={project} size="sm" watchHref={`/projects/${project.slug}#demo`} />
                <span className="flex items-center gap-1.5 text-[0.9375rem] font-semibold text-accent" aria-hidden="true">
                  Details
                  <ArrowRight />
                </span>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
