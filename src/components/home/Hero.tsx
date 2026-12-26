import React from 'react';
import Link from 'next/link';
import { site } from '@/data/site';
import { GitHubIcon, LinkedInIcon } from '@/components/Icons';
import AgentCard from './AgentCard';

const at = (i: number) => ({ '--i': i } as React.CSSProperties);

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="container-page pb-14 pt-10 md:pb-16 md:pt-14 lg:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[11fr_9fr] lg:gap-14">
        <div>
          <h1 id="hero-heading">
            <span className="hero-rise block text-xl font-medium text-ink sm:text-2xl" style={at(0)}>
              Hi, I&apos;m Aliza Ghaffar.
            </span>
            <span className="mt-4 block text-[2.25rem] font-bold leading-[1.06] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.5rem] xl:text-[3.875rem]">
              <span className="hero-rise block [text-wrap:balance]" style={at(1)}>
                I build AI agents that{' '}
              </span>
              <span className="hero-rise block [text-wrap:balance]" style={at(2)}>
                get <span className="whitespace-nowrap text-accent">real work</span> done.
              </span>
            </span>
          </h1>

          <p className="hero-rise mt-6 text-lg text-muted sm:text-xl" style={at(3)}>
            Agentic AI and full-stack developer in Karachi.
          </p>

          <div className="hero-rise mt-5 border-l-2 border-accent pl-4" style={at(4)}>
            <p className="text-[1.0625rem] font-bold text-ink">Sindh Madressatul Islam University (SMIU)</p>
            <p className="text-[1.0625rem] text-ink/90">BS Artificial Intelligence, 2024–2028</p>
          </div>

          <div className="hero-rise mt-9 flex flex-wrap items-center gap-3" style={at(5)}>
            <Link href="/projects" className="btn btn-primary">
              View Projects
            </Link>
            <a href={site.cv} download={site.cvFileName} className="btn btn-secondary">
              Download CV
            </a>
            <span className="ml-1 flex items-center gap-1">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors duration-fast hover:text-accent"
              >
                <GitHubIcon />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-muted transition-colors duration-fast hover:text-accent"
              >
                <LinkedInIcon />
              </a>
            </span>
          </div>
        </div>

        <AgentCard />
      </div>
    </section>
  );
}
