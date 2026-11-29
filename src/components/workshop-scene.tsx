export function WorkshopScene() {
  return (
    <svg
      viewBox="0 0 800 320"
      preserveAspectRatio="xMidYMid slice"
      className="block h-auto w-full max-md:h-auto md:h-full md:w-full"
      role="img"
      aria-label="Open Bench workshop storefront"
    >
      {/* sky */}
      <rect width="800" height="320" fill="#99ccff" />
      {/* distant mountains (Pikes Peak nod) */}
      <path
        d="M0 200 L80 120 L160 175 L250 95 L360 165 L430 110 L520 150 L620 75 L700 130 L800 90 L800 230 L0 230 Z"
        fill="#7eb3e8"
      />
      <path d="M120 200 L200 145 L280 185 L0 200 Z" fill="#6aa8e0" opacity="0.6" />
      {/* street */}
      <rect y="250" width="800" height="70" fill="#9ca3af" />
      <rect y="245" width="800" height="8" fill="#6b7280" />
      {/* sidewalk */}
      <rect y="235" width="800" height="10" fill="#d1d5db" />
      {/* building body */}
      <rect
        x="180"
        y="120"
        width="440"
        height="115"
        fill="#ffffff"
        stroke="#1f2937"
        strokeWidth="3"
      />
      {/* orange brand banner */}
      <rect x="180" y="120" width="440" height="36" fill="#f97316" />
      <text
        x="400"
        y="145"
        textAnchor="middle"
        fill="#ffffff"
        fontFamily="Archivo Black, sans-serif"
        fontSize="22"
      >
        Open Bench
      </text>
      {/* windows / door */}
      <rect
        x="210"
        y="170"
        width="90"
        height="55"
        fill="#bfdbfe"
        stroke="#1f2937"
        strokeWidth="2"
      />
      <rect
        x="355"
        y="165"
        width="90"
        height="65"
        fill="#e5e7eb"
        stroke="#1f2937"
        strokeWidth="2"
      />
      <rect
        x="500"
        y="170"
        width="90"
        height="55"
        fill="#bfdbfe"
        stroke="#1f2937"
        strokeWidth="2"
      />
      {/* recycling bins */}
      <rect
        x="95"
        y="218"
        width="28"
        height="22"
        fill="#3b82f6"
        stroke="#1f2937"
        strokeWidth="1.5"
      />
      <rect
        x="128"
        y="218"
        width="28"
        height="22"
        fill="#6b7280"
        stroke="#1f2937"
        strokeWidth="1.5"
      />
      {/* utility pole */}
      <rect x="700" y="40" width="8" height="210" fill="#4b5563" />
      <line x1="0" y1="55" x2="704" y2="55" stroke="#4b5563" strokeWidth="2" />
      <line x1="0" y1="70" x2="704" y2="70" stroke="#4b5563" strokeWidth="2" />
      <line x1="680" y1="40" x2="740" y2="80" stroke="#4b5563" strokeWidth="2" />
    </svg>
  );
}
