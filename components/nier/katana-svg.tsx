export function KatanaSVG({
  className = "",
  size = 200,
  direction = "right",
}: {
  className?: string
  size?: number
  direction?: "left" | "right"
}) {
  return (
    <svg
      width={size}
      height={size * 0.12}
      viewBox="0 0 400 48"
      className={`${className} ${direction === "left" ? "scale-x-[-1]" : ""}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Blade */}
      <path
        d="M60 24 L380 20 L400 24 L380 28 L60 24Z"
        fill="#d4cfc4"
        opacity="0.12"
      />
      {/* Blade edge highlight */}
      <line x1="70" y1="24" x2="395" y2="22" stroke="#d4cfc4" strokeWidth="0.5" opacity="0.25" />
      {/* Tsuba (guard) */}
      <ellipse cx="60" cy="24" rx="4" ry="12" fill="#d4cfc4" opacity="0.2" />
      <ellipse cx="60" cy="24" rx="3" ry="10" fill="none" stroke="#d4cfc4" strokeWidth="0.5" opacity="0.3" />
      {/* Tsuka (handle) wrapping */}
      <rect x="20" y="21" width="38" height="6" fill="#d4cfc4" opacity="0.1" />
      {/* Handle wrap pattern */}
      {[0, 6, 12, 18, 24, 30].map((x) => (
        <line
          key={x}
          x1={24 + x}
          y1="21"
          x2={28 + x}
          y2="27"
          stroke="#d4cfc4"
          strokeWidth="0.7"
          opacity="0.2"
        />
      ))}
      {/* Kashira (pommel) */}
      <rect x="16" y="22" width="6" height="4" rx="1" fill="#d4cfc4" opacity="0.15" />
      {/* Tip blood line effect */}
      <line x1="370" y1="24" x2="400" y2="24" stroke="#d4cfc4" strokeWidth="0.3" opacity="0.4" />
    </svg>
  )
}

export function KatanaDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`} aria-hidden="true">
      <KatanaSVG size={160} direction="left" />
      <div className="h-2 w-2 rotate-45 border border-foreground/20" />
      <KatanaSVG size={160} direction="right" />
    </div>
  )
}
