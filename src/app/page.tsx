import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import ProofRow from '@/components/home/ProofRow';
import FeaturedCarousel from '@/components/home/FeaturedCarousel';
import ContactCta from '@/components/home/ContactCta';
import HashRedirect from '@/components/HashRedirect';
import { featuredProjects } from '@/data/projects';

export const metadata: Metadata = {
  title: { absolute: 'Aliza Ghaffar | AI agents and full-stack development' },
  description:
    'Aliza Ghaffar builds AI agents that get real work done. Agentic AI and full-stack developer in Karachi, studying BS Artificial Intelligence at SMIU.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <HashRedirect />
      <Hero />
      <ProofRow />
      <FeaturedCarousel projects={featuredProjects} />
      <ContactCta />
    </>
  );
}
