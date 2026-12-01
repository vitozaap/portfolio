import Lenis from "lenis"
import { useEffect } from "react"

// Rolagem suave com inércia; desativada para quem prefere menos movimento
export function useSmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduceMotion.matches) return

    const lenis = new Lenis({ autoRaf: true, anchors: true })
    return () => lenis.destroy()
  }, [])
}
