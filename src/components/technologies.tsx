import { Icon, type IconifyIcon } from "@iconify/react"
import { Heart } from "lucide-react"
import { bullmqIcon } from "./icons/bullmq"
import { Badge } from "./ui/badge"

const categories = [
  "Linguagens & runtimes",
  "Frontend",
  "Backend",
  "Dados",
  "Cloud & infraestrutura",
  "Ferramentas",
] as const

type Category = (typeof categories)[number]

type Technology = {
  name: string
  icon: string | IconifyIcon
  category: Category
  favorite?: boolean
}

export const technologies = [
  {
    name: "Typescript",
    icon: "logos:typescript-icon",
    category: "Linguagens & runtimes",
    favorite: true,
  },
  {
    name: "JavaScript",
    icon: "logos:javascript",
    category: "Linguagens & runtimes",
  },
  {
    name: "Node",
    icon: "logos:nodejs-icon-alt",
    category: "Linguagens & runtimes",
    favorite: true,
  },
  { name: "Bun", icon: "logos:bun", category: "Linguagens & runtimes" },
  { name: "Java", icon: "logos:java", category: "Linguagens & runtimes" },
  { name: "Python", icon: "logos:python", category: "Linguagens & runtimes" },
  { name: "React", icon: "logos:react", category: "Frontend" },
  { name: "Next.js", icon: "logos:nextjs-icon", category: "Frontend" },
  { name: "Angular", icon: "logos:angular-icon", category: "Frontend" },
  { name: "Vite", icon: "logos:vitejs", category: "Frontend" },
  { name: "shadcn/ui", icon: "simple-icons:shadcnui", category: "Frontend" },
  { name: "Nest", icon: "logos:nestjs", category: "Backend" },
  { name: "Spring Boot", icon: "logos:spring-icon", category: "Backend" },
  { name: "BullMQ", icon: bullmqIcon, category: "Backend" },
  { name: "better-auth", icon: "simple-icons:betterauth", category: "Backend" },
  { name: "PostgreSQL", icon: "logos:postgresql", category: "Dados" },
  { name: "MySQL", icon: "logos:mysql-icon", category: "Dados" },
  { name: "Redis", icon: "logos:redis", category: "Dados" },
  { name: "PrismaORM", icon: "simple-icons:prisma", category: "Dados" },
  { name: "DrizzleORM", icon: "logos:drizzle-icon", category: "Dados" },
  {
    name: "Amazon Web Services",
    icon: "simple-icons:amazonwebservices",
    category: "Cloud & infraestrutura",
    favorite: true,
  },
  {
    name: "Google Cloud",
    icon: "logos:google-cloud",
    category: "Cloud & infraestrutura",
  },
  {
    name: "Docker",
    icon: "logos:docker-icon",
    category: "Cloud & infraestrutura",
  },
  {
    name: "Grafana",
    icon: "logos:grafana",
    category: "Cloud & infraestrutura",
  },
  {
    name: "Zabbix",
    icon: "selfhst:zabbix",
    category: "Cloud & infraestrutura",
  },
  { name: "Git", icon: "logos:git-icon", category: "Ferramentas" },
  { name: "GitHub", icon: "simple-icons:github", category: "Ferramentas" },
  {
    name: "CI/CD",
    icon: "carbon:continuous-integration",
    category: "Ferramentas",
  },
  { name: "Claude Code", icon: "logos:claude-code", category: "Ferramentas" },
] as const satisfies readonly Technology[]

export type TechnologyName = (typeof technologies)[number]["name"]

export function getTechnology(name: TechnologyName): Technology {
  return technologies.find(
    (technology) => technology.name === name
  ) as Technology
}

export function TechBadge({ name }: { name: TechnologyName }) {
  const { icon, favorite } = getTechnology(name)
  return (
    <Badge variant={"outline"}>
      <Icon icon={icon} data-icon="inline-start" />
      {name}
      {favorite && (
        <Heart
          data-icon="inline-end"
          aria-label="Favorita"
          className="fill-red-500 text-red-500"
        />
      )}
    </Badge>
  )
}

export default function Technologies() {
  return (
    <dl className="mt-2 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-[11rem_1fr]">
      {categories.map((category) => (
        <div key={category} className="contents">
          <dt className="text-xs text-muted-foreground sm:pt-0.5">
            {category}
          </dt>
          <dd className="-mt-2 flex flex-wrap gap-2 sm:mt-0">
            {technologies
              .filter((technology) => technology.category === category)
              .map(({ name }) => (
                <TechBadge key={name} name={name} />
              ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}
