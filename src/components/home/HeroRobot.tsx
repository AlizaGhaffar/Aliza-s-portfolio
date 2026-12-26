import React from 'react';

const amber = 'rgb(var(--c-accent))';
const dark = 'rgb(var(--c-bg))';
const ink = 'rgb(var(--c-ink))';
const bronze = 'rgb(196 140 48)';

// The robot that sits on the hero card with its laptop. Pure SVG and CSS: no JavaScript
// reaches the browser. Each moving part is its own small layer, so only `transform`
// changes. Decorative, so screen readers skip it.
export default function HeroRobot() {
  return (
    <div className="hero-robot" aria-hidden="true">
      <div className="hero-robot-parts">
        <span className="hero-robot-leg" style={{ left: 28 }} />
        <span className="hero-robot-leg hero-robot-leg-2" style={{ left: 52 }} />

        <span className="hero-robot-body">
          <svg viewBox="0 0 94 98" width="94" height="98" fill={amber}>
            <path d="M47 18V10" stroke={amber} strokeWidth="4" />
            <circle cx="47" cy="7" r="6.5" fill={ink} />
            <rect x="26" y="64" width="42" height="33" rx="11" />
            <rect y="37" width="16" height="20" rx="8" />
            <rect x="78" y="37" width="16" height="20" rx="8" />
            <rect x="8" y="17" width="78" height="55" rx="26" />
            <rect x="15" y="25" width="64" height="40" rx="19" fill={dark} />
            <circle cx="24" cy="54" r="4" fill={bronze} opacity="0.8" />
            <circle cx="70" cy="54" r="4" fill={bronze} opacity="0.8" />
            <path d="M41 54q6 6.5 12 0" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className="hero-robot-eyes">
            <svg viewBox="0 0 40 18" width="40" height="18" fill={ink}>
              <ellipse cx="7" cy="9" rx="6" ry="8" />
              <ellipse cx="33" cy="9" rx="6" ry="8" />
              <circle cx="9" cy="11.5" r="3" fill={dark} />
              <circle cx="31" cy="11.5" r="3" fill={dark} />
            </svg>
          </span>
        </span>

        <svg className="hero-robot-laptop" viewBox="0 0 58 32" width="58" height="32">
          <rect x="3" width="52" height="29" rx="4" fill="rgb(61 67 80)" />
          <rect y="28" width="58" height="4" rx="2" fill="rgb(98 105 120)" />
          <circle cx="29" cy="14" r="3.5" fill={amber} />
        </svg>
        <span className="hero-robot-hand" style={{ left: 13 }} />
        <span className="hero-robot-hand hero-robot-hand-2" style={{ left: 68 }} />

        <svg className="hero-robot-code" viewBox="0 0 38 22" width="38" height="22" fill="none" stroke={amber} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 4L2 11l7 7M29 4l7 7-7 7M22 2l-6 18" />
        </svg>
      </div>
    </div>
  );
}
