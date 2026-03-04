"use client"

import { useCallback, useEffect, useState, useRef } from "react"

const GLITCH_CHARS = "!@#$%^&*<>{}[]|/\\~`01"

interface GlitchTextProps {
  text: string
  className?: string
  as?: "h1" | "h2" | "h3" | "p" | "span"
  glitchOnHover?: boolean
  glitchOnReveal?: boolean
  intense?: boolean
}

export function GlitchText({
  text,
  className = "",
  as: Tag = "span",
  glitchOnHover = false,
  glitchOnReveal = true,
  intense = false,
}: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false)
  const [displayText, setDisplayText] = useState(text)
  const glitchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const scrambleIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const textRef = useRef<HTMLElement | null>(null)
  const hasRevealedRef = useRef(false)

  const runGlitch = useCallback(
    (speedMs: number, maxIterations: number, divider: number) => {
      if (scrambleIntervalRef.current) clearInterval(scrambleIntervalRef.current)
      setIsGlitching(true)

      let iterations = 0
      scrambleIntervalRef.current = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((char, i) => {
              if (char === " ") return " "
              if (iterations > i / divider) return text[i]
              return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
            })
            .join("")
        )
        iterations++
        if (iterations > maxIterations) {
          if (scrambleIntervalRef.current) clearInterval(scrambleIntervalRef.current)
          scrambleIntervalRef.current = null
          setDisplayText(text)
          setIsGlitching(false)
        }
      }, speedMs)
    },
    [text]
  )

  useEffect(() => {
    if (glitchOnHover) return

    const startGlitchCycle = () => {
      const nextGlitch = Math.random() * (intense ? 4000 : 8000) + (intense ? 1000 : 3000)
      glitchTimeoutRef.current = setTimeout(() => {
        runGlitch(40, intense ? 8 : 4, intense ? 1 : 2)

        setTimeout(
          () => {
            startGlitchCycle()
          },
          200 + Math.random() * 400
        )
      }, nextGlitch) as unknown as ReturnType<typeof setInterval>
    }

    startGlitchCycle()
    return () => {
      if (glitchTimeoutRef.current) clearTimeout(glitchTimeoutRef.current)
      if (scrambleIntervalRef.current) clearInterval(scrambleIntervalRef.current)
    }
  }, [glitchOnHover, intense, runGlitch])

  useEffect(() => {
    if (!glitchOnReveal) return
    const el = textRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRevealedRef.current) {
          hasRevealedRef.current = true
          runGlitch(intense ? 45 : 55, intense ? 18 : 14, intense ? 1 : 1.5)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [glitchOnReveal, intense, runGlitch])

  const handleMouseEnter = () => {
    if (!glitchOnHover) return
    runGlitch(30, 6, 2)
  }

  const handleMouseLeave = () => {
    if (!glitchOnHover) return
    setIsGlitching(false)
    setDisplayText(text)
  }

  return (
    <Tag
      ref={(node) => {
        textRef.current = node as unknown as HTMLElement | null
      }}
      className={`relative inline-block ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ animation: isGlitching ? undefined : "flicker 10s infinite" }}
    >
      {displayText}
      {isGlitching && (
        <>
          {/* Clone with clip-path glitch */}
          <span
            className="absolute inset-0"
            aria-hidden="true"
            style={{
              animation: "glitch 0.2s infinite",
              color: "#d4cfc4",
              textShadow: `${intense ? "3" : "2"}px 0 rgba(212, 207, 196, 0.5)`,
            }}
          >
            {displayText}
          </span>
          <span
            className="absolute inset-0"
            aria-hidden="true"
            style={{
              animation: "glitch2 0.2s infinite",
              color: "#d4cfc4",
              textShadow: `${intense ? "-3" : "-2"}px 0 rgba(107, 103, 96, 0.5)`,
            }}
          >
            {displayText}
          </span>
          {/* Extra RGB split layer for intense mode */}
          {intense && (
            <span
              className="absolute inset-0"
              aria-hidden="true"
              style={{
                animation: "glitch 0.15s infinite reverse",
                color: "transparent",
                textShadow: "4px 2px rgba(212, 207, 196, 0.15), -4px -2px rgba(107, 103, 96, 0.15)",
              }}
            >
              {displayText}
            </span>
          )}
        </>
      )}
    </Tag>
  )
}

export function CorruptedDataLine({ className = "" }: { className?: string }) {
  const [text, setText] = useState("")

  useEffect(() => {
    const chars = "ABCDEF0123456789"
    const generateLine = () =>
      Array.from({ length: 32 }, () => chars[Math.floor(Math.random() * chars.length)]).join(" ")
    setText(generateLine())
    const interval = setInterval(() => setText(generateLine()), 450)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`overflow-hidden font-mono text-[8px] tracking-[0.4em] text-foreground/[0.07] ${className}`} aria-hidden="true">
      {text}
    </div>
  )
}
