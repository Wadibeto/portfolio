"use client"

import { useEffect, useState } from "react"

export function LunarTearFlower({
  className = "",
  size = 40,
  glow = false,
}: {
  className?: string
  size?: number
  glow?: boolean
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {glow && (
        <defs>
          <radialGradient id="flowerGlow">
            <stop offset="0%" stopColor="#d4cfc4" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d4cfc4" stopOpacity="0" />
          </radialGradient>
        </defs>
      )}
      {glow && <circle cx="50" cy="50" r="45" fill="url(#flowerGlow)" />}
      {/* Outer petals */}
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={`outer-${angle}`}
          cx="50"
          cy="22"
          rx="9"
          ry="25"
          fill="#d4cfc4"
          opacity="0.15"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      {/* Inner petals */}
      {[30, 90, 150, 210, 270, 330].map((angle) => (
        <ellipse
          key={`inner-${angle}`}
          cx="50"
          cy="28"
          rx="6"
          ry="18"
          fill="#d4cfc4"
          opacity="0.25"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      {/* Delicate vein lines on petals */}
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <line
          key={`vein-${angle}`}
          x1="50"
          y1="50"
          x2="50"
          y2="20"
          stroke="#d4cfc4"
          strokeWidth="0.3"
          opacity="0.2"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      {/* Center */}
      <circle cx="50" cy="50" r="7" fill="#d4cfc4" opacity="0.35" />
      <circle cx="50" cy="50" r="4" fill="#d4cfc4" opacity="0.6" />
      <circle cx="50" cy="50" r="1.5" fill="#d4cfc4" opacity="0.9" />
    </svg>
  )
}

export function FlowerStem({
  height = 120,
  className = "",
  flowerSize = 28,
}: {
  height?: number
  className?: string
  flowerSize?: number
}) {
  return (
    <div className={`flex flex-col items-center ${className}`} aria-hidden="true">
      <LunarTearFlower size={flowerSize} glow />
      <svg width="2" height={height} viewBox={`0 0 2 ${height}`} className="-mt-1">
        <path
          d={`M1 0 Q0 ${height * 0.3} 1.5 ${height * 0.5} Q2 ${height * 0.7} 0.5 ${height}`}
          stroke="#d4cfc4"
          strokeWidth="0.5"
          fill="none"
          opacity="0.15"
        />
      </svg>
    </div>
  )
}

export function FlowerVine({
  className = "",
  side = "left",
}: {
  className?: string
  side?: "left" | "right"
}) {
  return (
    <div
      className={`pointer-events-none absolute ${className}`}
      aria-hidden="true"
      style={{ transform: side === "right" ? "scaleX(-1)" : undefined }}
    >
      <svg width="80" height="300" viewBox="0 0 80 300" fill="none">
        {/* Main vine */}
        <path
          d="M40 0 Q20 50 35 100 Q50 150 30 200 Q10 250 40 300"
          stroke="#d4cfc4"
          strokeWidth="0.5"
          opacity="0.12"
          fill="none"
        />
        {/* Branch 1 */}
        <path
          d="M35 80 Q15 70 5 90"
          stroke="#d4cfc4"
          strokeWidth="0.4"
          opacity="0.1"
          fill="none"
        />
        {/* Branch 2 */}
        <path
          d="M30 180 Q50 170 65 190"
          stroke="#d4cfc4"
          strokeWidth="0.4"
          opacity="0.1"
          fill="none"
        />
        {/* Small leaves */}
        <ellipse cx="8" cy="88" rx="6" ry="3" fill="#d4cfc4" opacity="0.06" transform="rotate(-20 8 88)" />
        <ellipse cx="62" cy="188" rx="6" ry="3" fill="#d4cfc4" opacity="0.06" transform="rotate(15 62 188)" />
      </svg>
      {/* Flowers along the vine */}
      <div className="absolute top-[60px] left-[18px]">
        <LunarTearFlower size={18} />
      </div>
      <div className="absolute top-[160px] left-[22px]">
        <LunarTearFlower size={14} />
      </div>
      <div className="absolute top-[250px] left-[30px]">
        <LunarTearFlower size={20} glow />
      </div>
    </div>
  )
}

export function FloatingFlowers() {
  const [glitchFlower, setGlitchFlower] = useState(-1)

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchFlower(Math.floor(Math.random() * 10))
      setTimeout(() => setGlitchFlower(-1), 120)
    }, 7000)
    return () => clearInterval(interval)
  }, [])

  const flowers = [
    { top: "8%", left: "3%", size: 55, delay: "0s", duration: "14s" },
    { top: "15%", right: "6%", size: 40, delay: "2s", duration: "16s" },
    { top: "30%", left: "5%", size: 30, delay: "4s", duration: "11s" },
    { top: "55%", left: "2%", size: 48, delay: "1s", duration: "13s" },
    { top: "70%", right: "4%", size: 35, delay: "3s", duration: "15s" },
    { top: "42%", right: "8%", size: 28, delay: "5s", duration: "12s" },
    { bottom: "12%", left: "6%", size: 42, delay: "2.5s", duration: "14s" },
    { bottom: "25%", right: "10%", size: 22, delay: "3.5s", duration: "10s" },
    { top: "85%", left: "10%", size: 32, delay: "1.5s", duration: "16s" },
    { top: "65%", left: "8%", size: 26, delay: "4.5s", duration: "11s" },
  ]

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {flowers.map((pos, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: pos.top,
            bottom: (pos as Record<string, unknown>).bottom as string | undefined,
            left: pos.left,
            right: pos.right,
            opacity: glitchFlower === i ? 0 : 0.5,
            animation: `float ${pos.duration} ease-in-out infinite`,
            animationDelay: pos.delay,
            transition: "opacity 0.1s",
            filter: glitchFlower === i ? "blur(2px)" : "none",
          }}
        >
          <LunarTearFlower size={pos.size} glow={i % 3 === 0} />
        </div>
      ))}
    </div>
  )
}

export function FlowerGarden({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-end justify-center gap-6 ${className}`} aria-hidden="true">
      <FlowerStem height={80} flowerSize={20} />
      <FlowerStem height={120} flowerSize={28} />
      <FlowerStem height={100} flowerSize={24} />
      <FlowerStem height={60} flowerSize={16} />
      <FlowerStem height={90} flowerSize={22} />
    </div>
  )
}
