"use client"

import { useEffect, useRef, useState } from "react"
import { LunarTearFlower, FlowerVine } from "./lunar-tear"
import { KatanaSVG } from "./katana-svg"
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

export function ProfilSection() {
  const { ref, visible } = useFadeIn()

  return (
    <section className="relative px-6 py-24">
      {/* Decorative large flower */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 opacity-[0.04]" aria-hidden="true">
        <LunarTearFlower size={250} glow />
      </div>

      {/* Flower vines on sides */}
      <FlowerVine className="left-0 top-0" side="left" />
      <FlowerVine className="right-0 top-0" side="right" />

      {/* Katana decoration */}
      <div className="absolute right-12 top-16 hidden opacity-20 lg:block" aria-hidden="true">
        <KatanaSVG size={180} direction="right" />
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="mb-12 flex items-center gap-4" id="profil">
          <LunarTearFlower size={16} />
          <span className="font-mono text-[10px] tracking-[0.5em] text-muted-foreground">
            <GlitchText text="PROFIL" as="span" glitchOnHover />
          </span>
          <span className="h-px flex-1 bg-foreground/10" />
          <LunarTearFlower size={16} />
        </div>

        <div
          ref={ref}
          className={`grid gap-12 transition-all duration-1000 md:grid-cols-2 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          {/* Left - Bio */}
          <div className="flex flex-col gap-6">
            <p className="font-serif text-lg leading-relaxed text-foreground/60">
              {"Etudiant en troisieme annee de Bachelor Cybersecurite a Ynov Campus Lille, je suis passionne par les nouvelles technologies et l'evolution de l'intelligence artificielle."}
            </p>
            <p className="font-serif text-lg leading-relaxed text-foreground/60">
              {"Curieux et autonome, j'aspire a approfondir mes competences en securite informatique et en developpement d'outils innovants."}
            </p>

            {/* Decorative separator with katana */}
            <div className="flex items-center gap-3">
              <KatanaSVG size={80} direction="left" />
              <LunarTearFlower size={20} glow />
              <KatanaSVG size={80} direction="right" />
            </div>

            <CorruptedDataLine />
          </div>

          {/* Right - Data points (NieR HUD style) */}
          <div className="border border-foreground/[0.06] p-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-2 w-2 rotate-45 border border-foreground/20" />
              <span className="font-mono text-[9px] tracking-[0.4em] text-muted-foreground">
                SYSTEM_DATA
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {[
                { label: "DATE_NAISSANCE", value: "04/11/2004" },
                { label: "LOCALISATION", value: "Tourcoing, 59200" },
                { label: "FORMATION", value: "B3 Cybersecurite" },
                { label: "CAMPUS", value: "Ynov Campus Lille" },
                { label: "STATUT", value: "Alternant" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="group flex items-center justify-between border-b border-foreground/[0.06] pb-3 transition-all duration-300 hover:border-foreground/20"
                >
                  <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-foreground/60">
                    <GlitchText text={item.value} as="span" glitchOnHover />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
