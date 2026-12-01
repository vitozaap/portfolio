import { Icon } from "@iconify/react"
import { Building2, CalendarDays, GraduationCap, MapPin } from "lucide-react"
import { type ReactNode, useEffect, useState } from "react"
import Me from "@/assets/me.jpeg"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { buttonVariants } from "./ui/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card"

const GITHUB_USERNAME = "vitozaap"
const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`
const LINKEDIN_URL = "https://linkedin.com/in/vitomenezes"

type GithubProfile = {
  login: string
  name: string | null
  avatar_url: string
  bio: string | null
  company: string | null
  location: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
}

// Busca uma única vez, na primeira abertura do card
let githubProfile: Promise<GithubProfile> | null = null
function fetchGithubProfile() {
  githubProfile ??= fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}`
  ).then((response) => {
    if (!response.ok) throw new Error(response.statusText)
    return response.json() as Promise<GithubProfile>
  })
  return githubProfile
}

const triggerClassName = buttonVariants({ variant: "ghost", size: "icon-sm" })

function ProfileHeader({
  image,
  name,
  handle,
}: {
  image: string
  name: string
  handle: string
}) {
  return (
    <div className="flex items-center gap-2.5">
      <Avatar size="lg">
        <AvatarImage src={image} alt={name} />
        <AvatarFallback>{name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <span className="font-heading text-sm font-medium">{name}</span>
        <span className="text-muted-foreground">{handle}</span>
      </div>
    </div>
  )
}

function Detail({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-center gap-1.5 text-muted-foreground [&>svg]:size-3.5 [&>svg]:shrink-0">
      {icon}
      <span>{children}</span>
    </li>
  )
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <span className="text-muted-foreground">
      <span className="font-medium text-foreground">{value}</span> {label}
    </span>
  )
}

function GithubCardContent() {
  const [profile, setProfile] = useState<GithubProfile | null>(null)
  const [error, setError] = useState(false)

  // O conteúdo só monta quando o card abre, então a busca é preguiçosa
  useEffect(() => {
    let active = true
    fetchGithubProfile()
      .then((data) => active && setProfile(data))
      .catch(() => active && setError(true))
    return () => {
      active = false
    }
  }, [])

  if (error) {
    return (
      <p className="text-muted-foreground">
        Não foi possível carregar o perfil agora.
      </p>
    )
  }

  if (!profile) {
    return (
      <div className="flex animate-pulse flex-col gap-2.5" aria-busy>
        <div className="flex items-center gap-2.5">
          <div className="size-10 rounded-full bg-muted" />
          <div className="flex flex-col gap-1.5">
            <div className="h-3 w-24 rounded-sm bg-muted" />
            <div className="h-2.5 w-16 rounded-sm bg-muted" />
          </div>
        </div>
        <div className="h-2.5 w-full rounded-sm bg-muted" />
        <div className="h-2.5 w-2/3 rounded-sm bg-muted" />
      </div>
    )
  }

  const memberSince = new Date(profile.created_at).getFullYear()

  return (
    <div className="flex flex-col gap-2.5">
      <ProfileHeader
        image={profile.avatar_url}
        name={profile.name ?? profile.login}
        handle={`@${profile.login}`}
      />
      {profile.bio && <p>{profile.bio}</p>}
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        <Stat value={profile.public_repos} label="repos" />
        <Stat value={profile.followers} label="seguidores" />
        <Stat value={profile.following} label="seguindo" />
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1">
        {profile.company && (
          <Detail icon={<Building2 aria-hidden />}>{profile.company}</Detail>
        )}
        {profile.location && (
          <Detail icon={<MapPin aria-hidden />}>{profile.location}</Detail>
        )}
        <Detail icon={<CalendarDays aria-hidden />}>desde {memberSince}</Detail>
      </ul>
    </div>
  )
}

function LinkedinCardContent() {
  return (
    <div className="flex flex-col gap-2.5">
      <ProfileHeader image={Me} name="Victor Santos" handle="in/vitomenezes" />
      <p>Programador fullstack · Analista de Monitoramento na MC1 Global</p>
      <ul className="flex flex-wrap gap-x-3 gap-y-1">
        <Detail icon={<GraduationCap aria-hidden />}>ADS · SENAC SP</Detail>
        <Detail icon={<MapPin aria-hidden />}>São Paulo, Brasil</Detail>
      </ul>
    </div>
  )
}

export default function ProfileCards() {
  return (
    <div className="flex items-center">
      <HoverCard>
        <HoverCardTrigger
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Perfil no GitHub"
          className={triggerClassName}
        >
          <Icon icon="simple-icons:github" />
        </HoverCardTrigger>
        <HoverCardContent
          side="top"
          align="start"
          sideOffset={8}
          className="w-80"
        >
          <GithubCardContent />
        </HoverCardContent>
      </HoverCard>
      <HoverCard>
        <HoverCardTrigger
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Perfil no LinkedIn"
          className={triggerClassName}
        >
          <Icon icon="simple-icons:linkedin" />
        </HoverCardTrigger>
        <HoverCardContent
          side="top"
          align="start"
          sideOffset={8}
          className="w-80"
        >
          <LinkedinCardContent />
        </HoverCardContent>
      </HoverCard>
    </div>
  )
}
