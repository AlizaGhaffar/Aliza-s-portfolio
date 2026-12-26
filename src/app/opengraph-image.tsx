import { ogImage, ogSize } from '@/lib/og';

export const alt = 'Aliza Ghaffar: I build AI agents that get real work done.';
export const size = ogSize;
export const contentType = 'image/png';
export const runtime = 'edge';

export default function Image() {
  return ogImage({
    title: 'I build AI agents that get real work done.',
    subtitle: 'Agentic AI and full-stack developer in Karachi. BS Artificial Intelligence, SMIU.',
  });
}
