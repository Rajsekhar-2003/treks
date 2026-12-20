export default function Mountains({ className = '' }) {
  return (
    <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f59e3a" stopOpacity=".22" />
          <stop offset="55%" stopColor="#5aa581" stopOpacity=".16" />
          <stop offset="100%" stopColor="#0b1f19" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1440" height="420" fill="url(#sky)" />
      <circle cx="1080" cy="118" r="46" fill="#ffdba8" opacity=".28" />
      <path d="M0 260 180 150l120 90 160-150 150 140 140-100 190 160 130-110 200 120 170-80v250H0z" fill="#3a8764" opacity=".38" />
      <path d="M0 320 220 200l130 100 200-170 190 190 170-120 210 180 150-100 170 110v110H0z" fill="#1a4636" opacity=".84" />
      <path d="M0 380 160 300l140 60 230-130 200 130 180-90 230 110 300-120v160H0z" fill="#0b1f19" />
    </svg>
  );
}
