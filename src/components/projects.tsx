import { Icon, type IconifyIcon } from "@iconify/react"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemHeader,
  ItemMedia,
  ItemTitle,
} from "./ui/item"
import { Badge } from "./ui/badge"
import { TechStack } from "./tech-stack"
import type { TechnologyName } from "./technologies"
import proteuIcon from "../assets/apple-icon.png"

type Status = "Ativo" | "Desenvolvimento" | "Finalizado" | "Manutenção"

export const statusClassName: Record<Status, string> = {
  Ativo: "bg-green-500/15 text-green-700 dark:text-green-400",
  Desenvolvimento: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
  Finalizado: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-400",
  Manutenção: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
}

type Project = {
  title: string
  about: string
  status: Status
  icon?: string | IconifyIcon
  image?: string
  url: string
  stack: TechnologyName[]
}

export const projects: Project[] = [
  {
    title: "Proteu",
    about:
      "App de ferramentas para vídeos e imagens com processamento em nuvem. Destaque para compressor de vídeo com até 90% de redução do tamanho.",
    status: "Ativo",
    url: "https://proteu.pro",
    image: proteuIcon,
    stack: [
      "Nest",
      "Typescript",
      "PrismaORM",
      "PostgreSQL",
      "BullMQ",
      "Redis",
      "better-auth",
      "Docker",
      "Amazon Web Services",
    ],
  },
  {
    title: "Modelo N-grama",
    about:
      "Modelo capaz de prever palavras dado um contexto usando grafos e treinado com contexto de PDFs.",
    status: "Finalizado",
    url: "https://github.com/vitozaap/ngrama",
    stack: ["Java", "Spring Boot", "React", "Typescript", "Vite"],
  },
  {
    title: "Portfolio",
    about:
      "Este portfólio que está vendo :). Dê uma olhada em seu código fonte.",
    status: "Ativo",
    url: "https://github.com/vitozaap/portfolio",
    stack: ["React", "Typescript", "Vite", "shadcn/ui"],
  },
  {
    title: "Ffmpeg CLI Wrapper",
    about:
      "Wrapper em formato CLI do ffmpeg feito em python capaz de converter e comprimir arquivos de vídeo. Usei como projeto final do curso de Harvard.",
    status: "Manutenção",
    url: "https://github.com/vitozaap/cs50-python-final-project",
    stack: ["Python"],
  },
]

export default function Projects() {
  return projects.map(({ title, about, status, icon, image, url, stack }) => (
    <Item
      key={title}
      variant="outline"
      className="flex-col flex-nowrap items-stretch"
      render={
        <a href={url} target="_blank" rel="noopener noreferrer">
          <ItemHeader className="basis-auto justify-start">
            <ItemMedia className="size-7 overflow-hidden rounded-md border">
              {image ? (
                <img src={image} alt="" className="size-full object-cover" />
              ) : (
                <Icon icon={icon ? icon : "simple-icons:github"} className="size-4" />
              )}
            </ItemMedia>
            <ItemTitle className="font-heading">
              {title}
              <Badge className={statusClassName[status]}>{status}</Badge>
            </ItemTitle>
          </ItemHeader>
          <ItemContent>
            <ItemDescription>{about}</ItemDescription>
          </ItemContent>
          <ItemFooter className="basis-auto">
            <TechStack stack={stack} />
          </ItemFooter>
        </a>
      }
    />
  ))
}
