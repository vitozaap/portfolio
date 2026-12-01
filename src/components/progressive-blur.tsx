import { cn } from "cn"
import type { CSSProperties } from "react"

// Cada camada desfoca o dobro da anterior e cobre uma faixa menor perto da
// borda; empilhadas, o desfoque cresce suavemente em direção ao topo
const layers = [0.5, 1, 2, 4, 8, 16].map((blur, index, all) => {
  const fadeEnd = 100 - (index / all.length) * 100
  const fadeStart = Math.max(fadeEnd - 100 / all.length - 15, 0)
  return {
    blur,
    mask: `linear-gradient(to bottom, black ${fadeStart}%, transparent ${fadeEnd}%)`,
  }
})

export function ProgressiveBlur({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-40 h-20 sm:h-24 print:hidden",
        className
      )}
    >
      {layers.map(({ blur, mask }) => (
        <div
          key={blur}
          className="absolute inset-0"
          style={
            {
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            } as CSSProperties
          }
        />
      ))}
      {/* Escurece levemente na cor do fundo para o conteúdo "sumir" no topo */}
      <div className="absolute inset-0 bg-linear-to-b from-background/80 via-background/30 to-transparent" />
    </div>
  )
}
