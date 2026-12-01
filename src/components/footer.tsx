import { Icon } from "@iconify/react"
import { Check, Copy } from "lucide-react"
import { useEffect, useId, useState } from "react"
import { useReveal } from "@/hooks/use-reveal"
import { socials } from "./social"
import { Paragraph, Title } from "./typography"
import { Button } from "./ui/button"

const email = socials
  .find(({ title }) => title === "Email")
  ?.url.replace("mailto:", "")

const links = socials.filter(({ title }) => title !== "Email")

// Linha ondulada que separa o conteúdo do rodapé
function WavyDivider() {
  const patternId = useId()
  return (
    <svg aria-hidden className="h-2 w-full text-border">
      <defs>
        <pattern
          id={patternId}
          width="16"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 6 L4 2 L8 6 L12 2 L16 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])

  if (!email) return null

  async function copyEmail() {
    if (!email) return
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      // Sem permissão para a área de transferência: abre o cliente de email
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <Button size={"lg"} onClick={copyEmail} aria-live="polite">
      {copied ? (
        <Check data-icon="inline-start" />
      ) : (
        <Copy data-icon="inline-start" />
      )}
      {copied ? "Email copiado!" : "Copiar meu email"}
    </Button>
  )
}

export default function Footer() {
  const ref = useReveal<HTMLElement>()

  return (
    <footer ref={ref} className="flex flex-col gap-16 pt-4 pb-8">
      <WavyDivider />
      <div className="flex flex-col gap-3">
        <Title>Procurando alguém para o seu time? Vamos conversar.</Title>
        <Paragraph className="text-muted-foreground">
          Estou em busca de um{" "}
          <strong className="font-medium text-foreground">
            estágio em desenvolvimento
          </strong>{" "}
          em <strong className="font-medium text-foreground">São Paulo</strong>:
          aplicações web fullstack, APIs em Node.js e infraestrutura em nuvem na
          AWS.
        </Paragraph>
        <div className="flex flex-wrap gap-2 pt-1">
          <CopyEmailButton />
          {links.map(({ title, icon, url }) => (
            <Button
              key={title}
              size={"lg"}
              variant={"outline"}
              nativeButton={false}
              render={
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <Icon icon={icon} data-icon="inline-start" />
                  {title}
                </a>
              }
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 text-center text-xs text-balance text-muted-foreground">
        <p>
          © {new Date().getFullYear()} Victor Santos. Desenvolvido e construído
          por mim.
        </p>
        <p className="text-[0.625rem]">
          Feito com React, Tailwind CSS e shadcn/ui.
        </p>
      </div>
    </footer>
  )
}
