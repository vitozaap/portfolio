import { Section } from "./components/section"
import { ThemeSwitcher } from "./components/theme-switcher"
import { Paragraph, Subtitle, Title } from "./components/typography"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "./components/ui/avatar"
import { Badge } from "./components/ui/badge"
import { Icon } from "@iconify/react"
import Me from "./assets/me.jpeg"
import { FaAws } from "react-icons/fa"
import { Button } from "./components/ui/button"
import Technologies from "./components/technologies"
import Education from "./components/education"
import Career from "./components/career"
import Social from "./components/social"
import Projects from "./components/projects"
import Contributions from "./components/contributions"
import Footer from "./components/footer"
import ProfileCards from "./components/profile-cards"
import { ProgressiveBlur } from "./components/progressive-blur"
import { useSmoothScroll } from "./hooks/use-smooth-scroll"

export function App() {
  useSmoothScroll()

  return (
    <div className="flex min-h-svh p-2 pt-28 items-center flex-col">
      <ProgressiveBlur />
      <div className="flex flex-col max-w-2xl gap-12">
        <Section className="flex-row items-center justify-between">
          <Avatar size="lg">
            <AvatarImage src={Me} alt="@vitozaap" />
            <AvatarFallback>V</AvatarFallback>
            <AvatarBadge className="bg-green-600 dark:bg-green-800" />
          </Avatar>
          <ThemeSwitcher />
        </Section>
        <Section>
          <div className="flex flex-wrap items-center gap-2">
            <Title>
              Prazer,{" "}
              <Button
                variant={"link"}
                className={
                  "font-heading text-lg p-0! font-semibold text-blue-500 dark:text-blue-400"
                }
              >
                <a
                  href="https://linkedin.com/in/vitomenezes"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Victor Santos
                </a>
              </Button>
              !
            </Title>
            <ProfileCards />
          </div>
          <Paragraph>
            Programador fullstack apaixonado por tecnologia. Em busca de um
            estágio aqui em{" "}
            <Badge variant={"outline"}>São Paulo, Brasil 🇧🇷</Badge>
          </Paragraph>
          <Paragraph>
            Desenvolvo aplicações majoritariamente em{" "}
            <Badge variant={"outline"}>
              <Icon icon={"logos:typescript-icon"} data-icon="inline-start" />{" "}
              TypeScript{" "}
            </Badge>{" "}
            no ecossistema{" "}
            <Badge variant={"outline"}>
              <Icon icon={"logos:nodejs-icon-alt"} data-icon="inline-start" />
              Node.js
            </Badge>
          </Paragraph>
          <Paragraph>
            Tenho experiência prática construindo aplicações que escalam em
            nuvem{" "}
            <Badge variant={"outline"}>
              <FaAws data-icon="inline-start" /> AWS
            </Badge>
          </Paragraph>
        </Section>

        <Section>
          <Subtitle>PROJETOS</Subtitle>
          <div className="flex flex-col gap-2">
            <Projects />
          </div>
        </Section>
        <Section>
          <Subtitle>Contribuições</Subtitle>
          <Paragraph>
            Minha atividade no GitHub ao longo do último ano:
          </Paragraph>
          <Contributions />
        </Section>
        <Section>
          <Subtitle>Social</Subtitle>
          <Paragraph>Você pode me encontrar por aqui:</Paragraph>
          <div className="flex flex-wrap gap-2">
            <Social />
          </div>
        </Section>
        <Section>
          <Subtitle>Carreira</Subtitle>
          <Career />
        </Section>
        <Section>
          <Subtitle>Educação</Subtitle>
          <Education />
        </Section>
        <Section>
          <Subtitle>TECNOLOGIAS</Subtitle>
          <Paragraph>
            Essas são as tecnologias que tenho familiaridade e/ou projetos
            desenvolvidos dentro e fora de minha vida acadêmica:
          </Paragraph>
          <Technologies />
        </Section>
        <Footer />
      </div>
    </div>
  )
}

export default App
