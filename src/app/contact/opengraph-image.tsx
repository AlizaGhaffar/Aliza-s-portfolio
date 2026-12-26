import { ogImage, ogSize } from '@/lib/og';

export const alt = 'Contact Aliza Ghaffar';
export const size = ogSize;
export const contentType = 'image/png';
export const runtime = 'edge';

export default function Image() {
  return ogImage({
    eyebrow: 'Contact',
    title: 'Hiring, or building something interesting?',
    subtitle: 'Write to me.',
  });
}
