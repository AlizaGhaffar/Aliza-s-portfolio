import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'This page does not exist on Aliza Ghaffar’s portfolio.',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="container-page pt-16 md:pt-28">
      <p className="text-[0.9375rem] font-semibold text-accent">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl">This page doesn&apos;t exist.</h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        The link may be old, or the address may have a typo. These will get you back on track.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go to Home
        </Link>
        <Link href="/projects" className="btn btn-secondary">
          See projects
        </Link>
      </div>
    </div>
  );
}
