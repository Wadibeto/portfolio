import { LunarTearFlower, FlowerGarden } from "./lunar-tear"
import { KatanaDivider } from "./katana-svg"
import { GlitchText, CorruptedDataLine } from "./glitch-text"

export function NierFooter() {
  return (
    <footer className="relative border-t border-foreground/[0.06] px-6 py-16">
      {/* Flower garden above footer content */}
      <FlowerGarden className="mb-8 opacity-30" />

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6">
        {/* Katana divider */}
        <KatanaDivider className="opacity-30" />

        {/* Flower decoration */}
        <LunarTearFlower size={36} glow />

        {/* System text */}
        <p className="font-mono text-[10px] tracking-[0.5em] text-muted-foreground/40">
          <GlitchText text="[SYSTEM] PORTFOLIO v2.0 | WADI BELKACEMI" as="span" />
        </p>

        <CorruptedDataLine />

        {/* Decorative bottom line */}
        <div className="flex items-center gap-3">
          <LunarTearFlower size={12} />
          <span className="h-px w-12 bg-foreground/10" />
          <span className="font-mono text-[8px] tracking-[0.3em] text-muted-foreground/30">
            GLORY TO MANKIND
          </span>
          <span className="h-px w-12 bg-foreground/10" />
          <LunarTearFlower size={12} />
        </div>

        {/* Final flower row */}
        <div className="flex items-center gap-4">
          <LunarTearFlower size={10} />
          <LunarTearFlower size={14} />
          <LunarTearFlower size={10} />
        </div>
      </div>
    </footer>
  )
}
