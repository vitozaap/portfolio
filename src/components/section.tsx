import { cn } from "cn"
import type { ComponentProps } from "react"
import { useReveal } from "@/hooks/use-reveal"

export function Section({ className, ...props }: ComponentProps<"div">) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className={cn("flex flex-col gap-2", className)} {...props} />
  )
}
