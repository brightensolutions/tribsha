export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7135A0" /><stop offset="1" stopColor="#4B176B" /></linearGradient>
        <linearGradient id="lg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#D6A044" stopOpacity=".15" /><stop offset="1" stopColor="#D6A044" /></linearGradient>
      </defs>
      <path d="M8 18h48c0 6-4 10-10 11h-8v25H26V29h-8C12 28 8 24 8 18z" fill="url(#lp)" />
      <path d="M14 58C20 36 32 20 52 12c-16 10-26 22-31 46z" fill="url(#lg)" />
      <path d="M54 4l1.8 5.2L61 11l-5.2 1.8L54 18l-1.8-5.2L47 11l5.2-1.8z" fill="#D6A044" />
    </svg>
  );
}
