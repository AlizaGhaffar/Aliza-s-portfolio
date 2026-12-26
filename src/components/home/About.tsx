import React from 'react';
import Image from 'next/image';
import { certificates, education, skills } from '@/data/profile';
import { site } from '@/data/site';
import { DownloadIcon, ExternalIcon } from '@/components/Icons';
import Timeline, { TimelineItem } from '@/components/Timeline';

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-28 grid gap-6 border-t border-line pt-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-12"
    >
      <h3 id={`${id}-heading`} className="text-2xl font-bold tracking-[-0.02em] text-ink">
        {title}
      </h3>
      <div>{children}</div>
    </section>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="container-page scroll-mt-28 pt-24 md:pt-32">
      <header data-reveal className="max-w-3xl">
        <h2 id="about-heading" className="text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl">About</h2>
        <p className="mt-6 text-lg leading-relaxed text-ink/90 sm:text-xl">
          I&apos;m Aliza, an AI student in Karachi. I study BS Artificial Intelligence at SMIU and train as an FDE
          &amp; Startup Founder Trainee under the Governor Sindh Initiative.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          I build AI agents and full-stack apps, mostly with Python, the OpenAI Agents SDK, FastAPI and Next.js. The
          work I like most is Forward Deployed Engineering: taking AI into a real customer or operational problem and
          making it work there.
        </p>
        <a href={site.cv} download={site.cvFileName} className="btn btn-secondary mt-8">
          <DownloadIcon />
          Download CV
        </a>
      </header>

      <div className="mt-16 space-y-16 md:mt-24 md:space-y-20">
        <Block id="education" title="Education">
          <Timeline>
            <TimelineItem>
              <p className="text-xl font-bold text-ink sm:text-2xl">{education.main.institution}</p>
              <p className="mt-1 text-lg text-ink/90">
                {education.main.degree}, {education.main.period}
              </p>
            </TimelineItem>
            <TimelineItem>
              <p className="text-lg font-semibold text-ink">{education.program.title}</p>
              <p className="mt-1 text-ink/90">{education.program.institution}</p>
              <p className="mt-1 text-muted">
                {education.program.period}. {education.program.note}.
              </p>
            </TimelineItem>
            <TimelineItem>
              <p className="text-[0.9375rem] text-subtle">Earlier: {education.earlier}</p>
            </TimelineItem>
          </Timeline>
        </Block>

        <Block id="skills" title="Skills">
          <dl data-reveal className="divide-y divide-line">
            {skills.map((group) => (
              <div key={group.category} className="grid gap-1 py-4 first:pt-0 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
                <dt className="text-muted">{group.category}</dt>
                <dd className="text-ink">{group.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block id="certificates" title="Certificates">
          <Timeline>
            {certificates.map((cert) => (
              <TimelineItem key={cert.title}>
                <div className="grid gap-5 sm:grid-cols-[13rem_minmax(0,1fr)] md:grid-cols-[9rem_minmax(0,1fr)] lg:grid-cols-[13rem_minmax(0,1fr)] sm:items-center sm:gap-8">
                <a
                  href={cert.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card project-media relative block aspect-[16/10] overflow-hidden rounded-xl border border-line bg-white"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Image
                    src={cert.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 208px, 90vw"
                    className="object-contain"
                  />
                </a>
                <div>
                  <h4 className="text-lg font-bold text-ink">{cert.title}</h4>
                  <p className="mt-1 text-ink/90">{cert.issuer}</p>
                  <p className="mt-1 text-muted">{cert.detail}</p>
                  <a
                    href={cert.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link mt-3 font-semibold text-accent"
                  >
                    {cert.link.label}
                    <ExternalIcon />
                    <span className="sr-only">: {cert.alt} (opens in a new tab)</span>
                  </a>
                </div>
                </div>
              </TimelineItem>
            ))}
          </Timeline>
        </Block>

        <Block id="approach" title="How I work">
          {/* Old links used /#interests for this block. */}
          <span id="interests" className="scroll-mt-28" />
          <div data-reveal className="max-w-2xl space-y-4 text-lg leading-relaxed text-ink/90">
            <p>
              I start with a clear spec and a plan before I write code, so what I build stays structured and easy to
              maintain.
            </p>
            <p>
              Next, I want to work as a Forward Deployed or Agentic AI Engineer. Later, I want to build for Physical
              AI and robotics with ROS 2, NVIDIA Isaac and Gazebo.
            </p>
          </div>
        </Block>
      </div>
    </section>
  );
}
