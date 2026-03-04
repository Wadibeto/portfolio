"use client"

import { useEffect, useState, useCallback } from "react"

// Random corrupted data strings for glitch text
const CORRUPTED_STRINGS = [
  "ERR0R_0x4E52",
  "[DATA_CORRUPT]",
  "FATAL::MEMORY",
  "#!@&*NULL",
  "0xDEADBEEF",
  "SEGMENT_FAULT",
  ">>OVERFLOW<<",
  "BLACK_BOX[?]",
  "//UNDEFINED",
  "NaN::NaN::NaN",
  "YORHA::ERR",
  "[REDACTED]",
  "LOGIC_VIRUS",
  "&&CORRUPTED",
  "pod::042>>err",
]

export function ScanlineOverlay() {
  const [glitchActive, setGlitchActive] = useState(false)
  const [tearOffset, setTearOffset] = useState(0)
  const [corruptedTexts, setCorruptedTexts] = useState<
    Array<{ text: string; x: number; y: number; opacity: number }>
  >([])

  const triggerGlitch = useCallback(() => {
    setGlitchActive(true)
    setTearOffset(Math.random() * 10 - 5)

    // Generate random corrupted text positions
    const count = Math.floor(Math.random() * 3) + 1
    const texts = Array.from({ length: count }, () => ({
      text: CORRUPTED_STRINGS[Math.floor(Math.random() * CORRUPTED_STRINGS.length)],
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      opacity: Math.random() * 0.15 + 0.05,
    }))
    setCorruptedTexts(texts)

    setTimeout(() => {
      setGlitchActive(false)
      setTearOffset(0)
      setCorruptedTexts([])
    }, 150 + Math.random() * 200)
  }, [])

  useEffect(() => {
    const scheduleGlitch = () => {
      const nextGlitch = Math.random() * 8000 + 6000
      return setTimeout(() => {
        triggerGlitch()
        timerId = scheduleGlitch()
      }, nextGlitch)
    }
    let timerId = scheduleGlitch()
    return () => clearTimeout(timerId)
  }, [triggerGlitch])

  return (
    <>
      {/* Moving scan line */}
      <div className="pointer-events-none fixed inset-0 z-50" aria-hidden="true">
        <div
          className="absolute left-0 right-0 h-[2px]"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(212, 207, 196, 0.06), transparent)",
            animation: "scanline 10s linear infinite",
          }}
        />
      </div>

      {/* Screen tear effect */}
      {glitchActive && (
        <div className="pointer-events-none fixed inset-0 z-[55]" aria-hidden="true">
          {/* Horizontal tear lines */}
          {Array.from({ length: 5 }).map((_, i) => {
            const y = Math.random() * 100
            return (
              <div
                key={i}
                className="absolute left-0 right-0"
                style={{
                  top: `${y}%`,
                  height: `${Math.random() * 3 + 1}px`,
                  transform: `translateX(${tearOffset * (i % 2 === 0 ? 1 : -1)}px)`,
                  background: `linear-gradient(90deg, transparent ${Math.random() * 20}%, rgba(212, 207, 196, 0.04) ${Math.random() * 40 + 20}%, transparent ${Math.random() * 30 + 70}%)`,
                }}
              />
            )
          })}

          {/* RGB split blocks */}
          {Array.from({ length: 3 }).map((_, i) => {
            const y = Math.random() * 100
            const height = Math.random() * 5 + 2
            return (
              <div
                key={`rgb-${i}`}
                className="absolute left-0 right-0"
                style={{
                  top: `${y}%`,
                  height: `${height}%`,
                  clipPath: `inset(0 ${Math.random() * 60}% 0 ${Math.random() * 40}%)`,
                  transform: `translateX(${(Math.random() - 0.5) * 8}px)`,
                  background: "rgba(212, 207, 196, 0.02)",
                  mixBlendMode: "difference",
                }}
              />
            )
          })}
        </div>
      )}

      {/* Corrupted data text */}
      {corruptedTexts.map((ct, i) => (
        <div
          key={i}
          className="pointer-events-none fixed z-[56] font-mono text-[10px] tracking-widest"
          aria-hidden="true"
          style={{
            left: `${ct.x}%`,
            top: `${ct.y}%`,
            opacity: ct.opacity,
            color: "#d4cfc4",
            textShadow: "1px 0 rgba(212, 207, 196, 0.3), -1px 0 rgba(107, 103, 96, 0.3)",
          }}
        >
          {ct.text}
        </div>
      ))}

      {/* Static noise texture - stronger */}
      <div
        className="pointer-events-none fixed inset-0 z-40 opacity-[0.015]"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          animation: "noise 1.2s steps(6) infinite",
        }}
      />

      {/* Horizontal scan lines - denser */}
      <div
        className="pointer-events-none fixed inset-0 z-40 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(212, 207, 196, 0.04) 1px, rgba(212, 207, 196, 0.04) 2px)",
        }}
      />

      {/* Vignette effect */}
      <div
        className="pointer-events-none fixed inset-0 z-40"
        aria-hidden="true"
        style={{
          background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      {/* NieR-style dotted border frame (like hacking game) */}
      <div className="pointer-events-none fixed inset-0 z-40 m-2 md:m-4" aria-hidden="true">
        {/* Top border */}
        <div
          className="absolute left-0 right-0 top-0 h-px"
          style={{
            backgroundImage: "repeating-linear-gradient(90deg, rgba(212, 207, 196, 0.08) 0px, rgba(212, 207, 196, 0.08) 3px, transparent 3px, transparent 8px)",
          }}
        />
        {/* Bottom border */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            backgroundImage: "repeating-linear-gradient(90deg, rgba(212, 207, 196, 0.08) 0px, rgba(212, 207, 196, 0.08) 3px, transparent 3px, transparent 8px)",
          }}
        />
        {/* Left border */}
        <div
          className="absolute bottom-0 left-0 top-0 w-px"
          style={{
            backgroundImage: "repeating-linear-gradient(180deg, rgba(212, 207, 196, 0.08) 0px, rgba(212, 207, 196, 0.08) 3px, transparent 3px, transparent 8px)",
          }}
        />
        {/* Right border */}
        <div
          className="absolute bottom-0 right-0 top-0 w-px"
          style={{
            backgroundImage: "repeating-linear-gradient(180deg, rgba(212, 207, 196, 0.08) 0px, rgba(212, 207, 196, 0.08) 3px, transparent 3px, transparent 8px)",
          }}
        />
        {/* Corner crosshairs */}
        {[
          { top: -1, left: -1 },
          { top: -1, right: -1 },
          { bottom: -1, left: -1 },
          { bottom: -1, right: -1 },
        ].map((pos, i) => (
          <div key={i} className="absolute" style={{ ...pos as React.CSSProperties }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <line x1="8" y1="0" x2="8" y2="16" stroke="#d4cfc4" strokeWidth="0.5" opacity="0.15" />
              <line x1="0" y1="8" x2="16" y2="8" stroke="#d4cfc4" strokeWidth="0.5" opacity="0.15" />
              <rect x="6" y="6" width="4" height="4" stroke="#d4cfc4" strokeWidth="0.5" opacity="0.1" fill="none" />
            </svg>
          </div>
        ))}
      </div>
    </>
  )
}
