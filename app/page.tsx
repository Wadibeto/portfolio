import { ScanlineOverlay } from "@/components/nier/scanline-overlay"
import { FloatingFlowers } from "@/components/nier/lunar-tear"
import { NierNav } from "@/components/nier/nier-nav"
import { HeroSection } from "@/components/nier/hero-section"
import { ProfilSection } from "@/components/nier/profil-section"
import { ExperienceSection } from "@/components/nier/experience-section"
import { FormationSection } from "@/components/nier/formation-section"
import { SkillsSection } from "@/components/nier/skills-section"
import { ContactSection } from "@/components/nier/contact-section"
import { NierFooter } from "@/components/nier/nier-footer"
import { KatanaDivider } from "@/components/nier/katana-svg"
import { FallingPetals } from "@/components/nier/falling-petals"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Atmospheric overlays */}
      <ScanlineOverlay />
      <FloatingFlowers />
      <FallingPetals />

      {/* Navigation */}
      <NierNav />

      {/* Sections */}
      <HeroSection />

      {/* Katana section divider */}
      <div className="mx-auto max-w-5xl px-6">
        <KatanaDivider className="opacity-20" />
      </div>

      <ProfilSection />

      <div className="mx-auto max-w-5xl px-6">
        <KatanaDivider className="opacity-15" />
      </div>

      <ExperienceSection />

      <div className="mx-auto max-w-5xl px-6">
        <KatanaDivider className="opacity-15" />
      </div>

      <FormationSection />

      <div className="mx-auto max-w-5xl px-6">
        <KatanaDivider className="opacity-15" />
      </div>

      <SkillsSection />

      <div className="mx-auto max-w-5xl px-6">
        <KatanaDivider className="opacity-15" />
      </div>

      <ContactSection />

      {/* Footer */}
      <NierFooter />
    </main>
  )
}
