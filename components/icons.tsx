

type IconProps = {
  size?: number;
};

const base = {
  fill: "none",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconFlame({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M12 2c1 3-2 4-2 7a2 2 0 0 0 4 0c0-1-.5-1.7-.5-1.7 2 1 3.5 3.5 3.5 6.2A5 5 0 0 1 7 13.5C7 9 12 7 12 2Z" />
    </svg>
  );
}

export function IconTree({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M12 3 6 11h3l-4 6h5v4M12 3l6 8h-3l4 6h-5" />
    </svg>
  );
}

export function IconFactory({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M3 21V11l5 3v-3l5 3v-3l5 3v7H3Z" />
      <path d="M7 21v-4M12 21v-4M17 21v-4M8 8c0-2 2-2 2-4" />
    </svg>
  );
}

export function IconCar({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M3 16v-3l2-5h9l3 5v3" />
      <path d="M2 16h20M6 16a2 2 0 1 1-4 0M22 16a2 2 0 1 1-4 0" />
    </svg>
  );
}

export function IconSun({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
    </svg>
  );
}

export function IconWave({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M2 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 20c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
    </svg>
  );
}

export function IconDrop({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13Z" />
    </svg>
  );
}

export function IconCrack({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M2 12h5l2-4 3 8 2-6 3 4h5" />
    </svg>
  );
}

export function IconWheat({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M12 22V6M12 6c-2 0-3-1-3-3M12 6c2 0 3-1 3-3M12 10c-2 0-3-1-3-3M12 10c2 0 3-1 3-3M12 14c-2 0-3-1-3-3M12 14c2 0 3-1 3-3" />
    </svg>
  );
}

export function IconWind({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5M3 12h15a2.5 2.5 0 1 1-2.5 2.5M3 16h9a2 2 0 1 1-2 2" />
    </svg>
  );
}

export function IconBolt({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    </svg>
  );
}

export function IconRecycle({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M7 19H4a2 2 0 0 1-1.7-3l1.6-2.7M9 3.5l2 3.5-3 1.7M14 19h5l-2 3.5M7 6.5 5 10M17 6.5l2 3.5-2 1.5M15 22l-2-3.5 3-1.5" />
    </svg>
  );
}

export function IconBus({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M3 11h18M7 20v-2M17 20v-2" />
      <circle cx="7" cy="16" r="1" fill="currentColor" />
      <circle cx="17" cy="16" r="1" fill="currentColor" />
    </svg>
  );
}

export function IconLeaf({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M5 20c8 0 14-6 14-14 0-1 0-2-.2-3C10 3 5 9 5 16c0 1.4.2 2.8.6 4Z" />
      <path d="M5 20c2-4 5-7 9-9" />
    </svg>
  );
}

export function IconPyramid({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M12 3 21 20H3L12 3Z" />
      <path d="M9 14h6M12 3v17" />
    </svg>
  );
}

export function IconCoast({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M2 18c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M4 14l4-7 4 5 3-4 5 6" />
    </svg>
  );
}

export function IconReef({ size = 28 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" {...base}>
      <path d="M3 20c1-6 2-10 4-10s2 6 3 6 1-8 3-8 2 8 3 8 1-5 3-5 2 5 2 9" />
    </svg>
  );
}
