type IconProps = { className?: string };

const base = "1.5" as const;

export function IconBriefcase({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="14" width="28" height="19" rx="1" stroke="currentColor" strokeWidth={base} />
      <path d="M15 14V10a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4" stroke="currentColor" strokeWidth={base} />
      <path d="M6 22h28" stroke="currentColor" strokeWidth={base} />
      <path d="M18 20h4v4h-4z" stroke="currentColor" strokeWidth={base} />
    </svg>
  );
}

export function IconBuilding({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M8 34V16l12-9 12 9v18" stroke="currentColor" strokeWidth={base} />
      <path d="M4 34h32" stroke="currentColor" strokeWidth={base} />
      <path d="M17 34V23h6v11" stroke="currentColor" strokeWidth={base} />
      <path d="M13 19h.01M27 19h.01M13 25h.01M27 25h.01" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconFamily({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle cx="14" cy="12" r="4" stroke="currentColor" strokeWidth={base} />
      <circle cx="27" cy="14" r="3.2" stroke="currentColor" strokeWidth={base} />
      <path d="M6 33v-3c0-4.4 3.6-8 8-8s8 3.6 8 8v3" stroke="currentColor" strokeWidth={base} />
      <path d="M23 33v-2.5c0-3.6 2.6-6.5 6-6.9" stroke="currentColor" strokeWidth={base} />
    </svg>
  );
}

export function IconContract({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M11 5h14l5 5v25H11z" stroke="currentColor" strokeWidth={base} />
      <path d="M25 5v5h5" stroke="currentColor" strokeWidth={base} />
      <path d="M15 18h10M15 23h10M15 28h6" stroke="currentColor" strokeWidth={base} strokeLinecap="round" />
    </svg>
  );
}

export function IconHandshake({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M4 18l7-6 7 5 3-2 9 7-4 5-2-1" stroke="currentColor" strokeWidth={base} strokeLinejoin="round" />
      <path d="M18 17l-5 6 4 4 2-2" stroke="currentColor" strokeWidth={base} strokeLinejoin="round" />
      <path d="M25 22l-4 5 3 3" stroke="currentColor" strokeWidth={base} strokeLinejoin="round" />
    </svg>
  );
}

export function IconShield({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M20 5l13 5v9c0 8.8-5.6 14.9-13 17-7.4-2.1-13-8.2-13-17v-9z" stroke="currentColor" strokeWidth={base} />
      <path d="M20 17v9M15.5 21.5L20 26l4.5-4.5" stroke="currentColor" strokeWidth={base} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
