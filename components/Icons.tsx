type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
export const PhoneIcon = ({ className }: P) => <svg viewBox="0 0 24 24" className={className} {...base}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>;
export const MailIcon = ({ className }: P) => <svg viewBox="0 0 24 24" className={className} {...base}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>;
export const PinIcon = ({ className }: P) => <svg viewBox="0 0 24 24" className={className} {...base}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>;
export const ArrowIcon = ({ className }: P) => <svg viewBox="0 0 24 24" className={className} {...base}><path d="M5 12h14M13 5l7 7-7 7" /></svg>;
export const ChevronIcon = ({ className }: P) => <svg viewBox="0 0 24 24" className={className} {...base}><path d="m6 9 6 6 6-6" /></svg>;
export const MenuIcon = ({ className }: P) => <svg viewBox="0 0 24 24" className={className} {...base}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
const duo = { fill: "none", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Compass: direction and purpose. */
export const PurposeIcon = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} {...duo} aria-hidden>
    <circle cx="32" cy="32" r="26" stroke="#2C123D" />
    <circle cx="32" cy="32" r="20" stroke="#2C123D" strokeOpacity=".35" strokeDasharray="1.5 3.5" />
    <path d="M32 4v5M32 55v5M4 32h5M55 32h5" stroke="#2C123D" />
    <path d="M32 14l5 18-5 18-5-18z" stroke="#2C123D" />
    <path d="M32 14l5 18H27z" fill="#D6A044" stroke="#D6A044" />
    <circle cx="32" cy="32" r="2.2" fill="#2C123D" stroke="none" />
  </svg>
);
/** Eye with rays: seeing the future. */
export const VisionIcon = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} {...duo} aria-hidden>
    <path d="M6 34s9.5-16 26-16 26 16 26 16-9.5 16-26 16S6 34 6 34z" stroke="#2C123D" />
    <circle cx="32" cy="34" r="9" stroke="#2C123D" />
    <circle cx="32" cy="34" r="4" fill="#D6A044" stroke="#D6A044" />
    <circle cx="34.5" cy="31.5" r="1.2" fill="#fff" stroke="none" />
    <path d="M32 6v6M17 10l3 5M47 10l-3 5" stroke="#D6A044" />
  </svg>
);
/** Flag on the summit: the mission to reach the top. */
export const MissionIcon = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} {...duo} aria-hidden>
    <path d="M4 56l18-26 9 12 7-9 22 23z" stroke="#2C123D" />
    <path d="M22 30l4 5.5-4 3.5-4-3z" stroke="#2C123D" strokeOpacity=".4" />
    <path d="M38 33V8" stroke="#2C123D" />
    <path d="M38 9h15l-4 5 4 5H38z" fill="#D6A044" stroke="#D6A044" />
    <path d="M2 56h60" stroke="#2C123D" strokeOpacity=".35" />
  </svg>
);
// Social icons (filled, use currentColor)
export const LinkedInIcon = ({ className }: P) => <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.15 1.46-2.15 2.96V21H9z" /></svg>;
export const InstagramIcon = ({ className }: P) => <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.9} aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>;
export const WhatsAppIcon = ({ className }: P) => <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.1.82.83-3.03-.2-.31a8.2 8.2 0 1 1 6.95 3.85zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.42-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48a.92.92 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.08 4.85 4.85 0 0 0 1.02 2.58c.12.16 1.76 2.7 4.27 3.78 1.6.69 2.22.75 3.02.63.49-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" /></svg>;
export const YouTubeIcon = ({ className }: P) => <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.75 15.02V8.98L15.5 12z" /></svg>;
/** Core values: two-tone line icons (plum lines, gold accents), matching Purpose / Vision / Mission. */
export const CompassionIcon = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} {...duo} aria-hidden>
    <path d="M32 54S8 40 8 23a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 17-24 31-24 31z" stroke="#2C123D" />
    <path d="M32 42s-11-6.5-11-14a5.5 5.5 0 0 1 11-2 5.5 5.5 0 0 1 11 2c0 7.5-11 14-11 14z" fill="#D6A044" stroke="#D6A044" />
  </svg>
);
export const IntegrityIcon = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} {...duo} aria-hidden>
    <path d="M32 8v46M20 56h24M12 16h40" stroke="#2C123D" />
    <circle cx="32" cy="10" r="3" fill="#D6A044" stroke="#D6A044" />
    <path d="M12 16 5 33h14zM52 16l-7 17h14z" stroke="#2C123D" />
    <path d="M5 33a7 5 0 0 0 14 0zM45 33a7 5 0 0 0 14 0z" fill="#D6A044" stroke="#D6A044" />
  </svg>
);
export const InclusivenessIcon = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} {...duo} aria-hidden>
    <circle cx="22" cy="20" r="8" stroke="#2C123D" />
    <circle cx="44" cy="22" r="7" fill="#D6A044" stroke="#D6A044" />
    <path d="M6 52c0-10 7-17 16-17s16 7 16 17" stroke="#2C123D" />
    <path d="M36 38c2-2 5-3 8-3 8 0 14 6 14 15" stroke="#D6A044" />
  </svg>
);
export const HumilityIcon = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} {...duo} aria-hidden>
    <path d="M32 56V30" stroke="#2C123D" />
    <path d="M32 34c0-10-7-16-18-16 0 10 7 16 18 16z" stroke="#2C123D" />
    <path d="M32 28c0-10 7-17 18-17 0 11-7 17-18 17z" fill="#D6A044" stroke="#D6A044" />
    <path d="M18 56h28" stroke="#2C123D" />
    <path d="M22 56c2-4 6-6 10-6s8 2 10 6" stroke="#2C123D" strokeOpacity=".4" />
  </svg>
);
