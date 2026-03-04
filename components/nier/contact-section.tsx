"use client"

import { useEffect, useRef, useState } from "react"
import { LunarTearFlower, FlowerStem, FlowerGarden } from "./lunar-tear"
import { KatanaSVG, KatanaDivider } from "./katana-svg"
import { GlitchText, CorruptedDataLine } from "./glitch-text"

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

export function ContactSection() {
  const { ref, visible } = useFadeIn()

  return (
    <section className="relative px-6 py-24">
      {/* Background katana X pattern */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02]" aria-hidden="true">
        <div className="rotate-[25deg]">
          <KatanaSVG size={400} direction="right" />
        </div>
        <div className="-mt-6 -rotate-[25deg]">
          <KatanaSVG size={400} direction="left" />
        </div>
      </div>

      {/* Flower stems in corners */}
      <div className="absolute bottom-0 left-6 hidden opacity-40 md:block" aria-hidden="true">
        <FlowerStem height={160} flowerSize={26} />
      </div>
      <div className="absolute bottom-0 right-6 hidden opacity-30 md:block" aria-hidden="true">
        <FlowerStem height={120} flowerSize={20} />
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="mb-12 flex items-center gap-4" id="contact">
          <LunarTearFlower size={16} />
          <span className="font-mono text-[10px] tracking-[0.5em] text-muted-foreground">
            <GlitchText text="CONTACT" as="span" glitchOnHover />
          </span>
          <span className="h-px flex-1 bg-foreground/10" />
          <KatanaSVG size={60} direction="right" />
          <LunarTearFlower size={20} glow />
        </div>

        <div
          ref={ref}
          className={`transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          <div className="relative border border-foreground/[0.06] p-8 md:p-12">
            {/* Dotted inner border */}
            <div className="absolute inset-3 pointer-events-none" aria-hidden="true">
              <div
                className="absolute inset-0 border"
                style={{
                  borderImage: "repeating-linear-gradient(90deg, rgba(212,207,196,0.06) 0px, rgba(212,207,196,0.06) 2px, transparent 2px, transparent 6px) 1",
                }}
              />
            </div>

            {/* Corner flowers */}
            <div className="absolute -left-3 -top-3" aria-hidden="true">
              <LunarTearFlower size={24} glow />
            </div>
            <div className="absolute -right-3 -top-3" aria-hidden="true">
              <LunarTearFlower size={24} glow />
            </div>
            <div className="absolute -bottom-3 -left-3" aria-hidden="true">
              <LunarTearFlower size={24} glow />
            </div>
            <div className="absolute -bottom-3 -right-3" aria-hidden="true">
              <LunarTearFlower size={24} glow />
            </div>

            <p className="mb-8 max-w-lg font-serif text-lg leading-relaxed text-foreground/50">
              {"N'hesitez pas a me contacter pour discuter d'un projet, d'une opportunite ou simplement echanger."}
            </p>

            <KatanaDivider className="mb-8 opacity-30" />

            <div className="flex flex-col gap-6">
              {/* Email */}
              <div className="group flex items-center gap-4">
                <LunarTearFlower size={12} />
                <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                  EMAIL
                </span>
                <span className="h-px w-4 bg-foreground/10" />
                <a
                  href="mailto:Wadi.belkacemi@gmail.com"
                  className="font-mono text-sm tracking-wider text-foreground/60 transition-colors hover:text-foreground"
                >
                  <GlitchText text="Wadi.belkacemi@gmail.com" as="span" glitchOnHover />
                </a>
              </div>

              {/* Phone */}
              <div className="group flex items-center gap-4">
                <LunarTearFlower size={12} />
                <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                  TEL
                </span>
                <span className="h-px w-4 bg-foreground/10" />
                <a
                  href="tel:+33782279233"
                  className="font-mono text-sm tracking-wider text-foreground/60 transition-colors hover:text-foreground"
                >
                  <GlitchText text="07.82.27.92.33" as="span" glitchOnHover />
                </a>
              </div>

              {/* Location */}
              <div className="group flex items-center gap-4">
                <LunarTearFlower size={12} />
                <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                  LIEU
                </span>
                <span className="h-px w-4 bg-foreground/10" />
                <span className="font-mono text-sm tracking-wider text-foreground/60">
                  Tourcoing, 59200
                </span>
              </div>

              {/* LinkedIn */}
              <div className="group flex items-center gap-4">
                <LunarTearFlower size={12} />
                <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                  LINKEDIN
                </span>
                <span className="h-px w-4 bg-foreground/10" />
                <a
                  href="https://linkedin.com/in/wadi-belkacemi-16b568292/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm tracking-wider text-foreground/60 transition-colors hover:text-foreground"
                >
                  <GlitchText text="wadi-belkacemi" as="span" glitchOnHover />
                </a>
              </div>
            </div>

            <CorruptedDataLine className="mt-8" />
          </div>
        </div>
      </div>
    </section>
  )
}
