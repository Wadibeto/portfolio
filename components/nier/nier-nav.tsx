"use client"

import { useState, useEffect } from "react"
import { GlitchText } from "./glitch-text"
import { LunarTearFlower } from "./lunar-tear"

const NAV_ITEMS = [
  { label: "PROFIL", href: "#profil" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "FORMATION", href: "#formation" },
  { label: "COMPETENCES", href: "#competences" },
  { label: "CONTACT", href: "#contact" },
]

export function NierNav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        {/* Logo / Name with flower */}
        <a href="#" className="group flex items-center gap-3">
          <LunarTearFlower size={20} className="transition-all duration-300 group-hover:scale-110" />
          <div className="flex h-8 w-8 items-center justify-center border border-foreground/20">
            <span className="font-mono text-xs text-foreground">W</span>
          </div>
          <span className="hidden font-serif text-sm tracking-[0.3em] text-foreground/80 sm:block">
            <GlitchText text="WADI BELKACEMI" as="span" glitchOnHover />
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative font-mono text-xs tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <GlitchText text={item.label} glitchOnHover />
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-foreground/40 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
          {/* Nav flower accent */}
          <li aria-hidden="true">
            <LunarTearFlower size={14} />
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex flex-col gap-1 md:hidden"
          aria-label="Menu de navigation"
        >
          <span className={`h-px w-5 bg-foreground transition-all duration-300 ${mobileOpen ? "translate-y-[5px] rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-foreground transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`h-px w-5 bg-foreground transition-all duration-300 ${mobileOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-b border-border bg-background/95 backdrop-blur-sm md:hidden">
          <ul className="flex flex-col items-center gap-6 py-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="flex items-center gap-2">
                <LunarTearFlower size={10} />
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-xs tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
