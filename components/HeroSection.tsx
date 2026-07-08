import type { ReactNode } from "react";

type HeroSectionProps = {
  eyebrow: string;
  title: string;
  children: ReactNode;
  cta?: ReactNode;
};

/**
 * The cinematic hero used on the Home page: a headline, supporting copy,
 * and a large split-earth graphic representing a damaged half and a
 * healthy half of the planet.
 */
function HeroSection({ eyebrow, title, children, cta }: HeroSectionProps) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <div className="hero-text">{children}</div>
        {cta && <div className="hero-cta">{cta}</div>}
      </div>

      <div className="hero-visual" aria-hidden="true">
        <svg viewBox="0 0 400 400" className="split-earth">
          <defs>
            <clipPath id="heroClip">
              <circle cx="200" cy="200" r="180" />
            </clipPath>
            <radialGradient id="glow" cx="50%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g clipPath="url(#heroClip)">
            {/* Healthy right half */}
            <rect x="200" y="0" width="200" height="400" fill="var(--soft-green)" />
            <path d="M200 40c50 20 70 60 55 100-12 32 20 46 45 70l40 0 0-210-140 0Z" fill="var(--deep-green)" opacity="0.5" />
            <circle cx="260" cy="120" r="18" fill="var(--deep-green)" opacity="0.35" />
            <circle cx="320" cy="240" r="24" fill="var(--deep-green)" opacity="0.3" />
            <path d="M210 320c30-10 50 10 70 4" stroke="var(--deep-green)" strokeWidth="4" fill="none" opacity="0.4" />

            {/* Damaged left half */}
            <rect x="0" y="0" width="200" height="400" fill="var(--clay)" />
            <path
              d="M0 120 L40 135 L25 165 L70 185 L45 215 L90 245 L60 275 L100 310 L70 400 L0 400 Z"
              fill="var(--clay-dark)"
              opacity="0.55"
            />
            <path d="M20 40 L70 70 M100 20 L130 60 M10 220 L60 250" stroke="var(--clay-dark)" strokeWidth="2.5" opacity="0.6" />
            <circle cx="120" cy="90" r="10" fill="var(--amber)" opacity="0.55" />
          </g>

          <circle cx="200" cy="200" r="180" fill="url(#glow)" />
          <circle cx="200" cy="200" r="180" fill="none" stroke="var(--ink)" strokeOpacity="0.12" strokeWidth="2" />
          <line x1="200" y1="20" x2="200" y2="380" stroke="var(--cream)" strokeWidth="2" opacity="0.55" />
        </svg>
      </div>
    </section>
  );
}

export default HeroSection;
