import { ogImage, ogSize } from '@/lib/og';
import { getProject } from '@/data/projects';

export const alt = 'Project by Aliza Ghaffar';
export const size = ogSize;
export const contentType = 'image/png';
export const runtime = 'edge';

export default function Image({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  return ogImage({
    eyebrow: project?.label ?? (project?.team ? 'Team project' : 'Project'),
    title: project?.title ?? 'Project',
    subtitle: project?.summary,
  });
}
