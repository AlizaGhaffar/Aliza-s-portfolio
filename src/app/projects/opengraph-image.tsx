import { ogImage, ogSize } from '@/lib/og';

export const alt = 'Projects by Aliza Ghaffar';
export const size = ogSize;
export const contentType = 'image/png';
export const runtime = 'edge';

export default function Image() {
  return ogImage({
    eyebrow: 'Projects',
    title: 'AI agents, pipelines and full-stack apps',
    subtitle: 'Smart Buyer AI, Digital Mazdoor, NimbusFlow and more.',
  });
}
