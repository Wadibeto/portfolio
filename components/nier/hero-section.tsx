"use client"

import { useEffect, useRef } from "react"
import { GlitchText, CorruptedDataLine } from "./glitch-text"
import { LunarTearFlower, FlowerStem } from "./lunar-tear"
import { KatanaSVG } from "./katana-svg"

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    requestAnimationFrame(() => {
      el.style.transition = "opacity 1.5s ease, transform 1.5s ease"
      el.style.opacity = "1"
      el.style.transform = "translateY(0)"
    })
  }, [])

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* NieR dotted border frame */}
      <div className="absolute inset-4 md:inset-10" aria-hidden="true">
        <div
          className="absolute inset-0 border"
          style={{
            borderImage: "repeating-linear-gradient(90deg, rgba(212,207,196,0.08) 0px, rgba(212,207,196,0.08) 4px, transparent 4px, transparent 10px) 1",
          }}
        />
      </div>

      {/* Corner decorations - L-shaped brackets */}
      {[
        "top-4 left-4 md:top-10 md:left-10",
        "top-4 right-4 md:top-10 md:right-10 scale-x-[-1]",
        "bottom-4 left-4 md:bottom-10 md:left-10 scale-y-[-1]",
        "bottom-4 right-4 md:bottom-10 md:right-10 scale-[-1]",
      ].map((pos, i) => (
        <div key={i} className={`absolute ${pos}`} aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <line x1="0" y1="0" x2="0" y2="24" stroke="#d4cfc4" strokeWidth="1" opacity="0.15" />
            <line x1="0" y1="0" x2="24" y2="0" stroke="#d4cfc4" strokeWidth="1" opacity="0.15" />
            <rect x="0" y="0" width="4" height="4" fill="#d4cfc4" opacity="0.08" />
          </svg>
        </div>
      ))}

      {/* Katana decoration - left side */}
      <div className="absolute left-8 top-1/3 hidden -rotate-90 opacity-30 lg:block" aria-hidden="true">
        <KatanaSVG size={300} direction="right" />
      </div>

      {/* Katana decoration - right side */}
      <div className="absolute right-8 bottom-1/3 hidden rotate-90 opacity-30 lg:block" aria-hidden="true">
        <KatanaSVG size={300} direction="left" />
      </div>

      {/* Flower stems on sides */}
      <div className="absolute bottom-16 left-8 hidden opacity-60 md:block" aria-hidden="true">
        <FlowerStem height={140} flowerSize={24} />
      </div>
      <div className="absolute bottom-24 left-16 hidden opacity-40 md:block" aria-hidden="true">
        <FlowerStem height={100} flowerSize={18} />
      </div>
      <div className="absolute bottom-20 right-10 hidden opacity-50 md:block" aria-hidden="true">
        <FlowerStem height={120} flowerSize={22} />
      </div>
      <div className="absolute bottom-16 right-20 hidden opacity-30 md:block" aria-hidden="true">
        <FlowerStem height={80} flowerSize={16} />
      </div>

      {/* Corrupted data background lines */}
      <div className="absolute left-0 right-0 top-[15%] flex flex-col gap-8" aria-hidden="true">
        <CorruptedDataLine />
        <CorruptedDataLine />
      </div>
      <div className="absolute bottom-[15%] left-0 right-0 flex flex-col gap-8" aria-hidden="true">
        <CorruptedDataLine />
        <CorruptedDataLine />
      </div>

      <div ref={containerRef} className="relative z-10 text-center">
        {/* System identifier */}
        <div className="mb-8 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-foreground/20" />
          <LunarTearFlower size={16} />
          <span className="font-mono text-[10px] tracking-[0.5em] text-muted-foreground">
            YORHA DESIGNATION
          </span>
          <LunarTearFlower size={16} />
          <span className="h-px w-8 bg-foreground/20" />
        </div>

        {/* Name */}
        <h1 className="mb-4 text-5xl font-light tracking-[0.15em] text-foreground md:text-7xl lg:text-8xl">
          <GlitchText text="WADI" as="span" intense />
        </h1>
        <h2 className="mb-8 text-2xl font-light tracking-[0.3em] text-foreground/60 md:text-3xl">
          <GlitchText text="BELKACEMI" as="span" />
        </h2>

        {/* Katana divider */}
        <div className="mx-auto mb-8 flex items-center justify-center gap-4">
          <KatanaSVG size={120} direction="left" />
          <LunarTearFlower size={28} glow />
          <KatanaSVG size={120} direction="right" />
        </div>

        {/* Subtitle */}
        <p className="mb-6 font-mono text-xs tracking-[0.3em] text-muted-foreground">
          <GlitchText text="ETUDIANT EN CYBERSECURITE [B3]" as="span" />
        </p>

        {/* Bio text */}
        <p className="mx-auto max-w-lg font-serif text-base leading-relaxed text-foreground/50 md:text-lg">
          {"Passionne par les nouvelles technologies, l'evolution de l'intelligence artificielle et la Cybersecurite. Curieux et autonome."}
        </p>

        {/* Decorative flower row */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <LunarTearFlower size={14} />
          <LunarTearFlower size={10} />
          <LunarTearFlower size={14} />
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground/50">
            SCROLL
          </span>
          <div className="relative h-8 w-px bg-foreground/10">
            <div
              className="absolute top-0 h-3 w-px bg-foreground/30"
              style={{ animation: "scanline 2s linear infinite" }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
