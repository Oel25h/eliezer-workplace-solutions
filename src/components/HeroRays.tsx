export default function HeroRays() {
  return (
    <svg
      aria-hidden
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="rayGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2E2A86" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#F0531C" stopOpacity="0.06" />
        </linearGradient>
        <radialGradient id="orb" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2E2A86" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#2E2A86" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="950" cy="200" r="380" fill="url(#orb)" />
      {Array.from({ length: 14 }).map((_, i) => {
        const angle = -50 + i * 7;
        const rad = (angle * Math.PI) / 180;
        const x2 = 950 + Math.cos(rad) * 1400;
        const y2 = 200 + Math.sin(rad) * 1400;
        return (
          <line key={i} x1={950} y1={200} x2={x2} y2={y2} stroke="url(#rayGrad)" strokeWidth="1" />
        );
      })}
    </svg>
  );
}
