import { Icon, type IconifyIcon } from "@iconify/react"
import { ArrowUpRight } from "lucide-react"
import { compareDatesDesc, isCurrent } from "@/lib/date"
import { TechBadge, type TechnologyName } from "./technologies"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion"

type Role = {
  title: string
  date: string
  details: string[]
  location?: string
  type?: string
  url?: string
  stack?: TechnologyName[]
}

type Company = {
  name: string
  icon?: string | IconifyIcon
  roles: Role[]
}

const companies: Company[] = [
  {
    name: "MC1 Global",
    roles: [
      {
        title: "Analista de Monitoramento",
        date: "2025 - atual",
        location: "São Paulo",
        details: [
          "Monitoração de 20/30 servidores em nuvem AWS e GCP através de Grafana e Zabbix",
          "Rodar e analisar queries em bancos Postgres e SQL Server"
        ],
        stack: ["Amazon Web Services", "Google Cloud", "Grafana", "Zabbix"],
      },
    ],
  },
]

function sortRoles(roles: Role[]) {
  return [...roles].sort((a, b) => compareDatesDesc(a.date, b.date))
}

// Empresa com o cargo mais recente primeiro
const sortedCompanies = companies
  .map((company) => ({ ...company, roles: sortRoles(company.roles) }))
  .sort((a, b) => compareDatesDesc(a.roles[0].date, b.roles[0].date))

function roleId(role: Role) {
  return `${role.title}-${role.date}`
}

function RoleItem({ title, date, details, location, type, url, stack }: Role) {
  const meta = [date, location, type].filter(Boolean).join(" · ")

  return (
    <AccordionItem
      value={roleId({ title, date, details })}
      className="relative pl-3 before:absolute before:top-4 before:left-0 before:h-px before:w-3 before:bg-border data-open:bg-transparent"
    >
      <AccordionTrigger className="rounded-md transition-colors hover:bg-muted hover:no-underline focus-visible:ring-2 focus-visible:ring-ring/30 dark:hover:bg-muted/50">
        <div className="flex flex-col gap-0.5">
          <h4 className="font-heading text-sm font-medium">{title}</h4>
          <p className="font-normal text-muted-foreground">{meta}</p>
        </div>
      </AccordionTrigger>
      <AccordionContent className="flex flex-col gap-3">
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-1 no-underline!"
          >
            {new URL(url).hostname}
            <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        )}
        <ul className="flex list-disc flex-col gap-1 pl-4 font-light marker:text-muted-foreground">
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        {stack && (
          <div className="flex flex-wrap gap-2">
            {stack.map((name) => (
              <TechBadge key={name} name={name} />
            ))}
          </div>
        )}
      </AccordionContent>
    </AccordionItem>
  )
}

export default function Career() {
  return (
    <div className="flex flex-col gap-8">
      {sortedCompanies.map(({ name, icon, roles }) => {
        const current = roles.some((role) => isCurrent(role.date))
        // Cargos atuais começam abertos; sem nenhum, abre o mais recente
        const openRoles = roles.filter((role) => isCurrent(role.date))
        const defaultValue = (
          openRoles.length ? openRoles : roles.slice(0, 1)
        ).map(roleId)

        return (
          <section key={name} className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-md border bg-background">
                <Icon icon={icon ?? "lucide:building-2"} className="size-4" />
              </div>
              <h3 className="font-heading text-sm font-medium">{name}</h3>
              {current && (
                <span
                  role="img"
                  aria-label="Atual"
                  className="size-2 rounded-full bg-green-500"
                />
              )}
            </div>
            <Accordion
              multiple
              defaultValue={defaultValue}
              className="ml-4 w-auto overflow-visible rounded-none border-0 border-l"
            >
              {roles.map((role) => (
                <RoleItem key={roleId(role)} {...role} />
              ))}
            </Accordion>
          </section>
        )
      })}
    </div>
  )
}
