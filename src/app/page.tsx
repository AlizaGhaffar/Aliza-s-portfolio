import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import ProofRow from '@/components/home/ProofRow';
import FeaturedCarousel from '@/components/home/FeaturedCarousel';
import ProjectMarquee from '@/components/home/ProjectMarquee';
import About from '@/components/home/About';
import Contact from '@/components/home/Contact';
import { featuredProjects, otherProjects } from '@/data/projects';

export const metadata: Metadata = {
  title: { absolute: 'Aliza Ghaffar | AI agents and full-stack development' },
  description:
    'Aliza Ghaffar builds AI agents that get real work done. Agentic AI and full-stack developer in Karachi, studying BS Artificial Intelligence at SMIU.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ProofRow />
      <section id="projects" aria-labelledby="featured-heading" className="scroll-mt-28 pt-20 md:pt-28">
        <FeaturedCarousel projects={featuredProjects} />
        <ProjectMarquee projects={otherProjects} />
      </section>
      <About />
      <Contact />
    </>
  );
}
