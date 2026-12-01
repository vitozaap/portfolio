import { useCallback } from "react"

// Intervalo entre elementos que aparecem juntos (ex.: tudo que já está na tela
// ao carregar), criando o efeito de entrada em sequência
const STAGGER_MS = 90

let observer: IntersectionObserver | null = null

function getObserver() {
  if (observer) return observer

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement)
        // Ordem do documento, para a sequência ir de cima para baixo
        .sort((a, b) =>
          a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
            ? -1
            : 1
        )

      visible.forEach((element, index) => {
        element.style.setProperty("--reveal-delay", `${index * STAGGER_MS}ms`)
        element.dataset.visible = ""
        observer?.unobserve(element)
      })
    },
    // Só revela quando o elemento já entrou um pouco na tela
    { rootMargin: "0px 0px -8% 0px" }
  )

  return observer
}

// Marca o elemento para animar (fade + subida) na primeira vez que aparece
export function useReveal<T extends HTMLElement>() {
  return useCallback((element: T | null) => {
    if (!element) return
    element.dataset.reveal = ""
    const currentObserver = getObserver()
    currentObserver.observe(element)
    return () => currentObserver.unobserve(element)
  }, [])
}
