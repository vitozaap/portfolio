import { Icon } from "@iconify/react"
import { cn } from "cn"
import { getTechnology, type TechnologyName } from "./technologies"
import { Avatar, AvatarGroup, AvatarGroupCount } from "./ui/avatar"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip"

type TechStackProps = {
  stack: TechnologyName[]
  max?: number
}

// O anel acompanha o fundo do card no hover para manter o recorte entre avatares
const hoverRingClassName = "group-hover/item:ring-muted"

export function TechStack({ stack, max = 4 }: TechStackProps) {
  const visible = stack.slice(0, max)
  const hidden = stack.slice(max)

  return (
    <AvatarGroup>
      {visible.map((name) => {
        const { icon } = getTechnology(name)
        return (
          <Tooltip key={name}>
            <Avatar size="sm" className={hoverRingClassName}>
              <TooltipTrigger
                aria-label={name}
                render={
                  <span className="flex size-full items-center justify-center rounded-full bg-background" />
                }
              >
                <Icon icon={icon} className="size-3" />
              </TooltipTrigger>
            </Avatar>
            <TooltipContent>{name}</TooltipContent>
          </Tooltip>
        )
      })}
      {hidden.length > 0 && (
        <Tooltip>
          <AvatarGroupCount
            className={cn(hoverRingClassName, "group-hover/item:bg-background")}
          >
            <TooltipTrigger
              aria-label={hidden.join(", ")}
              render={
                <span className="flex size-full items-center justify-center rounded-full" />
              }
            >
              +{hidden.length}
            </TooltipTrigger>
          </AvatarGroupCount>
          <TooltipContent>{hidden.join(", ")}</TooltipContent>
        </Tooltip>
      )}
    </AvatarGroup>
  )
}
