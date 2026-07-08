type EarthMarkProps = {
  size?: number;
};

function EarthMark({ size = 40 }: EarthMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="D:\project file\climate-website\climate-website\public\favicon.png"
      role="img"
      aria-label="Climate Watch logo"
    >
      <defs>
        <clipPath id="earthClip">
          <circle cx="32" cy="32" r="30" />
        </clipPath>
      </defs>

      <g clipPath="url(#earthClip)">
        {/* Right half — healthy side */}
        <rect x="32" y="0" width="32" height="64" fill="var(--soft-green)" />
        <path
          d="M32 8 C 44 12, 50 20, 48 30 C 46 40, 54 42, 58 48 L 64 48 L 64 0 L 32 0 Z"
          fill="var(--deep-green)"
          opacity="0.35"
        />
        <circle cx="44" cy="22" r="4" fill="var(--deep-green)" opacity="0.5" />
        <circle cx="52" cy="40" r="3" fill="var(--deep-green)" opacity="0.4" />

        {/* Left half — damaged side */}
        <rect x="0" y="0" width="32" height="64" fill="var(--clay)" />
        <path
          d="M0 20 L 10 24 L 6 30 L 16 34 L 10 40 L 22 44 L 14 50 L 24 56 L 18 64 L 0 64 Z"
          fill="var(--clay-dark)"
          opacity="0.55"
        />
        <path d="M4 10 L14 16 M20 6 L26 14 M2 46 L12 52" stroke="var(--clay-dark)" strokeWidth="1.2" opacity="0.6" />
      </g>

      {/* Outer ring */}
      <circle cx="32" cy="32" r="30" fill="none" stroke="var(--ink)" strokeOpacity="0.15" strokeWidth="1.5" />
      {/* Center seam */}
      <line x1="32" y1="2" x2="32" y2="62" stroke="var(--cream)" strokeWidth="1.5" opacity="0.6" />
    </svg>
  );
}

export default EarthMark;
