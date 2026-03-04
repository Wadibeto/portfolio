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

const FORMATIONS = [
  {
    title: "3eme annee Cybersecurite",
    school: "Ynov Campus (Campus de Lille), Croix",
    date: "Depuis 09.2025",
    description: "Bachelor Cybersecurite",
  },
  {
    title: "Bachelor 1",
    school: "ESME, Lille",
    date: "09.2022 - 06.2023",
    description: "Ecole d'ingenieur",
  },
  {
    title: "Baccalaureat General",
    school: "Lycee Sacre-Coeur, Tourcoing",
    date: "Obtenu",
    description: "Specialites : Mathematiques & Numerique et Sciences Informatiques",
  },
]

export function FormationSection() {
  const { ref, visible } = useFadeIn()

  return (
    <section className="relative px-6 py-24">
      {/* Flower vine decoration */}
      <FlowerVine className="right-0 top-0" side="right" />

      {/* Background katana */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-[15deg] opacity-[0.02]" aria-hidden="true">
        <KatanaSVG size={500} direction="left" />
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="mb-12 flex items-center gap-4" id="formation">
          <LunarTearFlower size={16} />
          <span className="font-mono text-[10px] tracking-[0.5em] text-muted-foreground">
            <GlitchText text="FORMATION" as="span" glitchOnHover />
          </span>
          <span className="h-px flex-1 bg-foreground/10" />
          <KatanaSVG size={60} direction="right" />
          <LunarTearFlower size={20} glow />
        </div>

        <div
          ref={ref}
          className={`flex flex-col gap-8 transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          {FORMATIONS.map((formation, i) => (
            <div
              key={i}
              className="group relative flex flex-col gap-4 border-l border-foreground/10 py-4 pl-8 transition-all duration-500 hover:border-foreground/30 hover:bg-secondary/10 md:flex-row md:items-start md:gap-12"
            >
              {/* Date */}
              <div className="shrink-0 md:w-40">
                <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                  <GlitchText text={formation.date} as="span" glitchOnHover />
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-lg font-light tracking-wider text-foreground">
                  <GlitchText text={formation.title} as="span" glitchOnHover />
                </h3>
                <p className="mt-1 font-mono text-xs tracking-wider text-muted-foreground">
                  {formation.school}
                </p>
                <p className="mt-2 text-sm text-foreground/50">
                  {formation.description}
                </p>
              </div>

              {/* Flower dot */}
              <div className="absolute -left-[8px] top-6" aria-hidden="true">
                <LunarTearFlower size={16} />
              </div>

              {/* Hover katana accent */}
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-500 group-hover:opacity-30" aria-hidden="true">
                <KatanaSVG size={80} direction="right" />
              </div>
            </div>
          ))}

          <CorruptedDataLine className="mt-4" />
        </div>
      </div>
    </section>
  )
}
