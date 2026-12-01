import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "cn"
import { useEffect, useMemo, useRef, useState } from "react"
import { parseISODate } from "@/lib/date"
import { Paragraph } from "./typography"
import { TooltipContent, TooltipTrigger } from "./ui/tooltip"

const GITHUB_USERNAME = "vitozaap"
const API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`

type Level = 0 | 1 | 2 | 3 | 4

type Contribution = {
  date: string
  count: number
  level: Level
}

type ContributionsResponse = {
  total: { lastYear: number }
  contributions: Contribution[]
}

const levels: Level[] = [0, 1, 2, 3, 4]

export const levelClassName: Record<Level, string> = {
  0: "bg-muted",
  1: "bg-green-600/30 dark:bg-green-500/25",
  2: "bg-green-600/55 dark:bg-green-500/45",
  3: "bg-green-600/80 dark:bg-green-500/70",
  4: "bg-green-600 dark:bg-green-500",
}

// Um único tooltip compartilhado entre todas as células do gráfico
const tooltipHandle = TooltipPrimitive.createHandle<string>()

const monthFormatter = new Intl.DateTimeFormat("pt-BR", { month: "short" })
const dayFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
})

function formatMonth(date: Date) {
  const month = monthFormatter.format(date).replace(".", "")
  return month.charAt(0).toUpperCase() + month.slice(1)
}

function formatContribution({ date, count }: Contribution) {
  const day = dayFormatter.format(parseISODate(date))
  if (count === 0) return `Nenhuma contribuição em ${day}`
  return `${count} ${count === 1 ? "contribuição" : "contribuições"} em ${day}`
}

// Agrupa os dias em semanas (colunas) começando no domingo
function toWeeks(contributions: Contribution[]) {
  if (contributions.length === 0) return []
  const offset = parseISODate(contributions[0].date).getDay()
  const days: (Contribution | null)[] = [
    ...Array(offset).fill(null),
    ...contributions,
  ]
  const weeks: (Contribution | null)[][] = []
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7))
  return weeks
}

// Rótulo do mês na primeira semana em que ele aparece
function toMonthLabels(weeks: (Contribution | null)[][]) {
  const labels: (string | null)[] = []
  let lastMonth = -1
  let lastLabelIndex = -1

  weeks.forEach((week, index) => {
    const firstDay = week.find((day) => day !== null)
    const date = firstDay ? parseISODate(firstDay.date) : null
    if (!date || date.getMonth() === lastMonth) {
      labels.push(null)
      return
    }
    // Evita sobreposição quando o primeiro mês ocupa poucas semanas
    if (lastLabelIndex !== -1 && index - lastLabelIndex < 3) {
      labels[lastLabelIndex] = null
    }
    lastMonth = date.getMonth()
    lastLabelIndex = index
    labels.push(formatMonth(date))
  })

  return labels
}

// Placeholder com o mesmo formato enquanto os dados carregam
function emptyYear(): Contribution[] {
  const today = new Date()
  return Array.from({ length: 365 }, (_, i) => {
    const date = new Date(today)
    date.setDate(today.getDate() - 364 + i)
    const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`
    return { date: iso, count: 0, level: 0 }
  })
}

export default function Contributions() {
  const [data, setData] = useState<ContributionsResponse | null>(null)
  const [error, setError] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch(API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(response.statusText)
        return response.json() as Promise<ContributionsResponse>
      })
      .then(setData)
      .catch((err) => {
        if (err.name !== "AbortError") setError(true)
      })
    return () => controller.abort()
  }, [])

  const weeks = useMemo(
    () => toWeeks(data?.contributions ?? emptyYear()),
    [data]
  )
  const monthLabels = useMemo(() => toMonthLabels(weeks), [weeks])

  // Em telas pequenas, mostra primeiro as semanas mais recentes
  useEffect(() => {
    if (weeks.length === 0) return
    const element = scrollRef.current
    if (element) element.scrollLeft = element.scrollWidth
  }, [weeks])

  if (error) {
    return (
      <Paragraph className="text-muted-foreground">
        Não foi possível carregar as contribuições agora.{" "}
        <a
          href={`https://github.com/${GITHUB_USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          Veja no GitHub
        </a>
        .
      </Paragraph>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <div ref={scrollRef} className="w-0 min-w-full overflow-x-auto pb-1">
        <div
          className={cn(
            "flex w-max flex-col gap-1 transition-opacity",
            !data && "animate-pulse"
          )}
          aria-busy={!data}
        >
          <div className="flex gap-0.5 text-[0.625rem] text-muted-foreground">
            {monthLabels.map((label, index) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: posições fixas
                key={index}
                className="relative h-4 w-2.5"
              >
                {label && (
                  <span className="absolute left-0 whitespace-nowrap">
                    {label}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-0.5">
            {weeks.map((week) => (
              <div
                key={week.find((day) => day)?.date}
                className="flex flex-col gap-0.5"
              >
                {week.map((day, index) =>
                  day ? (
                    <TooltipTrigger
                      key={day.date}
                      handle={tooltipHandle}
                      payload={formatContribution(day)}
                      disabled={!data}
                      render={
                        <div
                          className={cn(
                            "size-2.5 rounded-xs",
                            levelClassName[day.level]
                          )}
                        />
                      }
                    />
                  ) : (
                    // biome-ignore lint/suspicious/noArrayIndexKey: dias vazios
                    <div key={index} className="size-2.5" />
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <TooltipPrimitive.Root handle={tooltipHandle}>
        {({ payload }) => <TooltipContent>{payload}</TooltipContent>}
      </TooltipPrimitive.Root>
      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          {data
            ? `${data.total.lastYear} contribuições no último ano.`
            : "Carregando contribuições..."}
        </span>
        <div className="flex items-center gap-1">
          <span>Menos</span>
          {levels.map((level) => (
            <div
              key={level}
              className={cn("size-2.5 rounded-xs", levelClassName[level])}
            />
          ))}
          <span>Mais</span>
        </div>
      </div>
    </div>
  )
}
