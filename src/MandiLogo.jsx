/**
 * MandiLogo — Brand-accurate SVG wordmark
 * Based on Mandi Brandbook by Pomelli
 *
 * Colors:
 *   Box: Cardinal Red #E63946 → #C62828
 *   Wordmark: Navy #0D1B2A
 *   Tagline: Red #E63946
 */
export default function MandiLogo({ width = 160, dark = false, showTagline = true }) {
  const aspectRatio = showTagline ? 0.34 : 0.26
  const height = width * aspectRatio

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 500 ${showTagline ? 170 : 130}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Mandi logo"
      role="img"
    >
      {/* ── Icon box ── */}
      <rect x="0" y="8" width="116" height="116" rx="22" fill="url(#mandi_grad_box)" />

      {/* Wave / footer inside box */}
      <path
        d="M0 88 Q16 76 36 86 Q56 96 76 84 Q96 72 116 82 L116 130 Q88 138 58 128 Q30 118 0 128 Z"
        fill="url(#mandi_grad_wave)"
        opacity="0.85"
      />

      {/* M letterform (white) */}
      <path
        d="M15 28 L15 84 L31 84 L31 54 L48 74 L65 54 L65 84 L81 84 L81 28 L65 28 L48 56 L31 28 Z"
        fill="white"
        opacity="0.95"
      />

      {/* ── Wordmark: Mandi ── */}
      <text
        x="133"
        y="94"
        fontFamily="'Poppins', 'Inter', sans-serif"
        fontWeight="900"
        fontSize="76"
        fill={dark ? '#0D1B2A' : '#0D1B2A'}
        letterSpacing="-3"
      >
        Mandi
      </text>

      {/* Red accent dot above the i */}
      <circle cx="454" cy="20" r="9" fill="#E63946" />

      {/* ── Tagline ── */}
      {showTagline && (
        <text
          x="134"
          y="130"
          fontFamily="'Poppins', 'Inter', sans-serif"
          fontWeight="700"
          fontSize="15"
          fill="#E63946"
          letterSpacing="2.2"
        >
          BUY SMARTER. SELL FASTER.
        </text>
      )}

      {/* ── Gradient defs ── */}
      <defs>
        <linearGradient id="mandi_grad_box" x1="0" y1="0" x2="116" y2="124" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E63946" />
          <stop offset="100%" stopColor="#C62828" />
        </linearGradient>
        <linearGradient id="mandi_grad_wave" x1="0" y1="72" x2="116" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0D1B2A" />
          <stop offset="100%" stopColor="#1A2E44" />
        </linearGradient>
      </defs>
    </svg>
  )
}
