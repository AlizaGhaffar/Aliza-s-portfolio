import { ogImage, ogSize } from '@/lib/og';

export const alt = 'About Aliza Ghaffar';
export const size = ogSize;
export const contentType = 'image/png';
export const runtime = 'edge';

export default function Image() {
  return ogImage({
    eyebrow: 'About',
    title: 'AI student and developer in Karachi',
    subtitle: 'BS Artificial Intelligence, Sindh Madressatul Islam University (SMIU), 2024–2028.',
  });
}
