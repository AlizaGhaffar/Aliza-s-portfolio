import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects, type Project } from '@/data/projects';
import { pageMeta } from '@/lib/meta';
import DemoButtons from '@/components/DemoButtons';
import FalsePositiveBars from '@/components/FalsePositiveBars';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import { ArrowLeft, ArrowRight, ExternalIcon, GitHubIcon } from '@/components/Icons';

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params) {
  const project = getProject(params.slug);
  if (!project) return {};
  return pageMeta({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} data-reveal className="scroll-mt-28 border-t border-line pt-10">
      <h2 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function TechStack({ project }: { project: Project }) {
  return (
    <dl className="space-y-5">
      {project.tech.map((group) => (
        <div key={group.label}>
          <dt className="text-[0.9375rem] text-muted">{group.label}</dt>
          <dd className="mt-1.5 text-ink">{group.items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  );
}

function Links({ project }: { project: Project }) {
  const items = [
    project.liveUrl && { label: 'Live site', href: project.liveUrl },
    project.youtube && { label: 'Demo video on YouTube', href: project.youtube.url },
    { label: project.team ? 'Source code (team repository)' : 'Source code on GitHub', href: project.repoUrl },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} target="_blank" rel="noopener noreferrer" className="link text-accent">
            {item.href === project.repoUrl ? <GitHubIcon className="h-4 w-4" /> : null}
            {item.label}
            <ExternalIcon />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectPage({ params }: Params) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const cs = project.caseStudy;
  const isSmartBuyer = project.slug === 'smart-buyer-ai';

  return (
    <article className="container-page pt-8 md:pt-12">
      <Link href="/projects" className="link text-[0.9375rem] text-muted hover:text-ink">
        <ArrowLeft className="arrow-back h-4 w-4" />
        All projects
      </Link>

      <header data-reveal className="mt-8 max-w-3xl">
        {(project.label || project.team) && (
          <p className={project.label ? 'eyebrow' : 'text-[0.9375rem] font-semibold text-muted'}>
            {project.label ?? 'Team project'}
          </p>
        )}
        <h1 className="mt-3 text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem]">
          {project.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-ink/90 sm:text-xl">
          {isSmartBuyer
            ? 'Smart Buyer AI helps people find international buyers of raw sheep wool, duck down or cashmere, and shows the evidence behind every lead.'
            : project.summary}
        </p>
        {isSmartBuyer && (
          <p className="mt-5 inline-flex rounded-lg border border-accent/40 px-4 py-2.5 text-lg font-semibold text-ink">
            False-positive rate cut from <span className="mx-1.5 text-accent">85% to 15%</span>
          </p>
        )}
        <div className="mt-8">
          <DemoButtons project={project} watchHref="#demo" />
        </div>
      </header>

      {isSmartBuyer && (
        <div data-reveal className="mt-12 md:mt-16">
          <div className="flex rounded-2xl border border-line bg-surface-2 p-7 sm:p-10 lg:p-14">
            <FalsePositiveBars />
          </div>
        </div>
      )}

      <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20">
        <div className="max-w-3xl space-y-12">
          {cs ? (
            <>
              {cs.problem && (
                <Section title="Problem">
                  <p className="text-lg leading-relaxed text-ink/90">{cs.problem}</p>
                </Section>
              )}
              {cs.built && (
                <Section title="What I built">
                  <p className="text-lg leading-relaxed text-ink/90">{cs.built}</p>
                </Section>
              )}
              {cs.howItWorks && (
                <Section title="How it works">
                  <ol className="space-y-4">
                    {cs.howItWorks.map((step, i) => (
                      <li key={step} className="flex gap-4 text-lg text-ink/90">
                        <span className="w-6 flex-none pt-0.5 text-base font-semibold tabular-nums text-accent">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </Section>
              )}
              {cs.result && (
                <Section title="Result">
                  <p className="text-lg leading-relaxed text-ink/90">{cs.result}</p>
                </Section>
              )}
            </>
          ) : (
            <Section title="About this project">
              <p className="text-lg leading-relaxed text-ink/90">{project.description}</p>
            </Section>
          )}

          {project.youtube && (
            <Section title="Demo" id="demo">
              <YouTubeEmbed id={project.youtube.id} title={project.youtube.title} vertical={project.youtube.vertical} />
            </Section>
          )}
        </div>

        <aside className="space-y-12 lg:pt-10">
          <div data-reveal>
            <h2 className="text-lg font-bold text-ink">Tech stack</h2>
            <div className="mt-4">
              <TechStack project={project} />
            </div>
          </div>
          <div data-reveal>
            <h2 className="text-lg font-bold text-ink">Links</h2>
            <div className="mt-4">
              <Links project={project} />
            </div>
          </div>
        </aside>
      </div>

      <nav aria-label="Next project" className="mt-20 border-t border-line pt-10 md:mt-28">
        <Link href={`/projects/${next.slug}`} className="group block max-w-3xl">
          <span className="text-[0.9375rem] text-muted">Next project</span>
          <span className="mt-2 flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] text-ink transition-colors duration-fast group-hover:text-accent sm:text-3xl">
            {next.title}
            <ArrowRight className="arrow h-6 w-6 flex-none" />
          </span>
        </Link>
      </nav>
    </article>
  );
}
