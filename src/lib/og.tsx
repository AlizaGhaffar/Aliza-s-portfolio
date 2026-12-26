import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

// Text-only social preview in the site's colors. Shared by every opengraph-image route.
export function ogImage({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0E1116',
          color: '#F2EFE9',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, letterSpacing: '-0.02em' }}>Aliza Ghaffar</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {eyebrow ? (
            <div style={{ display: 'flex', fontSize: 30, color: '#F5B84B', fontWeight: 600, marginBottom: 20 }}>
              {eyebrow}
            </div>
          ) : null}
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 40 ? 64 : 80,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.035em',
              maxWidth: 1040,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: 'flex', fontSize: 32, color: '#AEACAA', marginTop: 28, maxWidth: 1000, lineHeight: 1.35 }}>
              {subtitle}
            </div>
          ) : null}
        </div>
        <div style={{ display: 'flex', height: 6, width: 120, background: '#F5B84B', borderRadius: 3 }} />
      </div>
    ),
    ogSize,
  );
}
