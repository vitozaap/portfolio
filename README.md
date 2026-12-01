# Portfolio

Meu portfólio pessoal: uma página única e minimalista que reúne quem eu sou, meus projetos,
minha atividade no GitHub, carreira, educação e as tecnologias com que trabalho.

> Acesse em [vitozap.dev](https://vitozap.dev)

---

## ✦ Destaques

- **Contribuições do GitHub**: gráfico de atividade do último ano, carregado da
  [github-contributions-api](https://github.com/grubersjoe/github-contributions-api).
- **Tema claro/escuro**: paleta *Honey Sandstone*, com troca entre claro, escuro e sistema.
- **Cantos em squircle**: aplicados onde o navegador suporta `corner-shape`.
- **Scroll suave** com Lenis e desfoque progressivo no topo da página.

---

## ✦ Stack

| Camada | Tecnologia |
|---|---|
| Build | **Vite** |
| UI | **React 19** + **TypeScript** |
| Estilo | **Tailwind CSS v4** |
| Componentes | **shadcn/ui** (sobre **`@base-ui/react`**) |
| Ícones | **Iconify**, **Lucide** e **React Icons** |
| Scroll | **Lenis** |
| Lint/format | **Biome** |

---

## ✦ Começando

**Pré-requisito:** [Bun](https://bun.sh).

```bash
git clone https://github.com/vitozaap/portfolio.git
cd portfolio
bun install
bun run dev
```

### Scripts

| Comando | Ação |
|---|---|
| `bun run dev` | roda o dev server |
| `bun run build` | typecheck + build de produção |
| `bun run preview` | serve o build de produção |
| `bun run lint` | lint com Biome |
| `bun run format` | formata com Biome |
| `bun run typecheck` | `tsc --noEmit` |

---

## ✦ Estrutura

```
src/
  App.tsx           página única com todas as seções
  index.css         tokens de tema (CSS variables) + config do Tailwind v4
  components/       seções (projetos, carreira, contribuições...) e ui/ do shadcn
  hooks/            hooks (scroll suave)
  lib/              utilitários
```

---

<div align="center">

**Victor Santos** · feito com React, Claude e amor <3

</div>
