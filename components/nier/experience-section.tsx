"use client"

import { useEffect, useRef, useState } from "react"
import { LunarTearFlower } from "./lunar-tear"
import { KatanaDivider, KatanaSVG } from "./katana-svg"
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

function SectionHeader({ title, id }: { title: string; id: string }) {
  return (
    <div className="mb-12 flex items-center gap-4" id={id}>
      <LunarTearFlower size={16} />
      <span className="font-mono text-[10px] tracking-[0.5em] text-muted-foreground">
        <GlitchText text={title} as="span" glitchOnHover />
      </span>
      <span className="h-px flex-1 bg-foreground/10" />
      <KatanaSVG size={60} direction="right" />
    </div>
  )
}

const EXPERIENCES = [
  {
    title: "Alternant Mentor Cyber",
    company: "Lille Ynov Campus, Croix",
    date: "Depuis 09.2025",
    details: [
      "Suivi des etudiants, accompagnements",
      "Organisation de conferences et ateliers pratiques",
      "Visites de data-center",
    ],
  },
  {
    title: "Stage IA / MLOps",
    company: "Arkel, Paris",
    date: "01.2025 - 03.2025",
    details: [
      "Formation IA, Cloud, Terraform, Python",
      "Developpement de logiciels d'automatisation",
      "Montages videos, overlay...",
    ],
  },
  {
    title: "Stage Web",
    company: "Kribis",
    date: "Stage",
    details: [
      "Creation de sites web et flyers publicitaires",
      "Apprentissage du fonctionnement d'un site internet",
      "Developpement d'applications mobiles",
    ],
  },
  {
    title: "Stage Observation",
    company: "Nereus Technologies, Roubaix",
    date: "2024",
    details: ["Observation et decouverte du milieu professionnel"],
  },
]

const ACHIEVEMENTS = [
  {
    title: "Concours d'Eloquence",
    place: "Finaliste",
    event: "Eicar Paris x Ynov",
    date: "2023",
  },
  {
    title: "Concours Ydays Event",
    place: "3eme place",
    event: "Meilleur projet entrepreneuriat - Lille Ynov Campus",
    date: "06.2025",
  },
  {
    title: "CTF - Capture The Flag",
    place: "Participant",
    event: "Hackvens, Airbus France, Oxyhack, Ynov",
    date: "Depuis 09.2023",
  },
]

export function ExperienceSection() {
  const { ref, visible } = useFadeIn()

  return (
    <section className="relative px-6 py-24">
      {/* Decorative katana background */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[20deg] opacity-[0.03]" aria-hidden="true">
        <KatanaSVG size={600} direction="right" />
      </div>

      <div className="mx-auto max-w-5xl">
        <SectionHeader title="EXPERIENCES" id="experience" />

        <div
          ref={ref}
          className={`transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          {/* Experience timeline */}
          <div className="relative">
            {/* Vertical line with flowers */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-foreground/10 md:left-[120px]" aria-hidden="true" />

            <div className="flex flex-col gap-12">
              {EXPERIENCES.map((exp, i) => (
                <div key={i} className="group relative flex flex-col gap-1 pl-6 md:flex-row md:gap-8 md:pl-0">
                  {/* Date */}
                  <div className="w-full shrink-0 md:w-[120px] md:text-right">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                      <GlitchText text={exp.date} as="span" glitchOnHover />
                    </span>
                  </div>

                  {/* Flower on timeline dot */}
                  <div className="absolute left-[-7px] top-0 hidden md:left-[113px] md:block" aria-hidden="true">
                    <LunarTearFlower size={16} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 border border-transparent pl-0 transition-all duration-500 group-hover:border-foreground/[0.06] group-hover:bg-secondary/20 md:pl-6 md:group-hover:p-4">
                    <h3 className="text-lg font-light tracking-wider text-foreground">
                      <GlitchText text={exp.title} as="span" glitchOnHover />
                    </h3>
                    <p className="mt-1 font-mono text-xs tracking-wider text-muted-foreground">
                      {exp.company}
                    </p>
                    <ul className="mt-3 flex flex-col gap-1.5">
                      {exp.details.map((detail, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-foreground/50">
                          <LunarTearFlower size={8} className="mt-1.5 shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Katana divider before achievements */}
          <KatanaDivider className="my-16 opacity-60" />

          {/* Achievements */}
          <div>
            <div className="mb-8 flex items-center gap-4">
              <LunarTearFlower size={16} />
              <span className="font-mono text-[10px] tracking-[0.5em] text-muted-foreground">
                <GlitchText text="ACCOMPLISSEMENTS" as="span" glitchOnHover />
              </span>
              <span className="h-px flex-1 bg-foreground/10" />
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {ACHIEVEMENTS.map((ach, i) => (
                <div
                  key={i}
                  className="group relative border border-foreground/[0.06] p-6 transition-all duration-500 hover:border-foreground/20 hover:bg-secondary/30"
                >
                  {/* Corner flower */}
                  <div className="absolute -right-2 -top-2 opacity-0 transition-opacity duration-300 group-hover:opacity-60" aria-hidden="true">
                    <LunarTearFlower size={20} glow />
                  </div>

                  <p className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                    {ach.date}
                  </p>
                  <h4 className="mt-2 text-base font-light tracking-wider text-foreground">
                    {ach.title}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-foreground/60">
                    {ach.place}
                  </p>
                  <p className="mt-2 text-sm text-foreground/40">
                    {ach.event}
                  </p>
                </div>
              ))}
            </div>

            <CorruptedDataLine className="mt-8" />
          </div>
        </div>
      </div>
    </section>
  )
}
