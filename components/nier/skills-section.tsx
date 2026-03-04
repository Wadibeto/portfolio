"use client"

import { useEffect, useRef, useState } from "react"
import { LunarTearFlower, FlowerGarden } from "./lunar-tear"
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

const SKILL_CATEGORIES = [
  {
    title: "LANGAGES",
    skills: [
      { name: "Python", level: 85 },
      { name: "JavaScript", level: 75 },
      { name: "PHP", level: 60 },
      { name: "SQL", level: 70 },
      { name: "Flutter", level: 55 },
    ],
  },
  {
    title: "DEVOPS",
    skills: [
      { name: "Terraform", level: 70 },
      { name: "GCP", level: 65 },
      { name: "AWS", level: 60 },
      { name: "Docker", level: 75 },
    ],
  },
  {
    title: "RESEAU & SYSTEME",
    skills: [
      { name: "Adressage IP", level: 80 },
      { name: "VLAN", level: 70 },
      { name: "VMWare", level: 75 },
      { name: "Serveurs", level: 65 },
    ],
  },
]

const LANGUAGES = [
  { name: "Francais", level: "Natif" },
  { name: "Anglais", level: "Professionnel" },
]

const INTERESTS = [
  "Football", "Basketball", "Natation", "Judo", "Danse",
  "Jeux-video", "IA / Agent IA",
]

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [animated, setAnimated] = useState(false)
  const [glitchWidth, setGlitchWidth] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  // Random glitch on skill bars
  useEffect(() => {
    if (!animated) return
    const interval = setInterval(() => {
      if (Math.random() > 0.9) {
        setGlitchWidth(level + (Math.random() - 0.5) * 10)
        setTimeout(() => setGlitchWidth(0), 100)
      }
    }, 2000)
    return () => clearInterval(interval)
  }, [animated, level])

  return (
    <div ref={ref} className="group">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="font-mono text-xs tracking-wider text-foreground/70">
          <GlitchText text={name} as="span" glitchOnHover />
        </span>
        <span className="font-mono text-[10px] text-muted-foreground">
          {animated ? level : 0}%
        </span>
      </div>
      <div className="relative h-[2px] w-full bg-foreground/10">
        <div
          className="absolute inset-y-0 left-0 bg-foreground/40 transition-all duration-1000 ease-out"
          style={{ width: animated ? `${glitchWidth || level}%` : "0%" }}
        />
        {/* Glitch flicker on the bar */}
        {animated && (
          <div
            className="absolute inset-y-0 left-0 bg-foreground/20"
            style={{
              width: `${level}%`,
              animation: "flicker 3s infinite",
              animationDelay: `${delay}ms`,
            }}
          />
        )}
      </div>
    </div>
  )
}

export function SkillsSection() {
  const { ref, visible } = useFadeIn()

  return (
    <section className="relative px-6 py-24">
      {/* NieR crosshair decoration */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-[0.04]" aria-hidden="true">
        <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="95" stroke="#d4cfc4" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="65" stroke="#d4cfc4" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="35" stroke="#d4cfc4" strokeWidth="0.5" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="#d4cfc4" strokeWidth="0.5" />
          <line x1="0" y1="100" x2="200" y2="100" stroke="#d4cfc4" strokeWidth="0.5" />
          {/* Diagonal crosshairs */}
          <line x1="30" y1="30" x2="170" y2="170" stroke="#d4cfc4" strokeWidth="0.3" />
          <line x1="170" y1="30" x2="30" y2="170" stroke="#d4cfc4" strokeWidth="0.3" />
          {/* Small marks */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1={100 + Math.cos((angle * Math.PI) / 180) * 90}
              y1={100 + Math.sin((angle * Math.PI) / 180) * 90}
              x2={100 + Math.cos((angle * Math.PI) / 180) * 80}
              y2={100 + Math.sin((angle * Math.PI) / 180) * 80}
              stroke="#d4cfc4"
              strokeWidth="0.5"
            />
          ))}
        </svg>
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="mb-12 flex items-center gap-4" id="competences">
          <LunarTearFlower size={16} />
          <span className="font-mono text-[10px] tracking-[0.5em] text-muted-foreground">
            <GlitchText text="COMPETENCES" as="span" glitchOnHover />
          </span>
          <span className="h-px flex-1 bg-foreground/10" />
          <KatanaSVG size={60} direction="right" />
        </div>

        <div
          ref={ref}
          className={`transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
        >
          {/* Skill categories grid */}
          <div className="grid gap-12 md:grid-cols-3">
            {SKILL_CATEGORIES.map((category) => (
              <div key={category.title} className="border border-foreground/[0.04] p-5">
                <div className="mb-6 flex items-center gap-2">
                  <LunarTearFlower size={12} />
                  <h3 className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-col gap-4">
                  {category.skills.map((skill, i) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={i * 150}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Katana divider */}
          <KatanaDivider className="my-16 opacity-40" />

          {/* Languages and Interests */}
          <div className="grid gap-12 md:grid-cols-2">
            {/* Languages */}
            <div className="border border-foreground/[0.04] p-5">
              <div className="mb-6 flex items-center gap-2">
                <LunarTearFlower size={12} />
                <h3 className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                  LANGUES
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                {LANGUAGES.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between border-b border-foreground/[0.06] pb-3">
                    <span className="text-sm tracking-wider text-foreground/70">
                      {lang.name}
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-muted-foreground">
                      <GlitchText text={lang.level} as="span" glitchOnHover />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="border border-foreground/[0.04] p-5">
              <div className="mb-6 flex items-center gap-2">
                <LunarTearFlower size={12} />
                <h3 className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                  INTERETS
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="group relative border border-foreground/[0.08] px-3 py-1.5 font-mono text-[10px] tracking-wider text-foreground/50 transition-all duration-300 hover:border-foreground/20 hover:text-foreground/70"
                  >
                    <GlitchText text={interest} as="span" glitchOnHover />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Flower garden at bottom */}
          <FlowerGarden className="mt-12 opacity-40" />

          <CorruptedDataLine className="mt-8" />
        </div>
      </div>
    </section>
  )
}
