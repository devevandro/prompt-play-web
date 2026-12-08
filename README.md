# prompt-play-web

Site do PromptPlay, o terminal de áudios.

## Stack

- Next.js (App Router) + React 19 + TypeScript
- Tailwind CSS v4 com tokens do design system
- shadcn/ui, Zod, Vitest + Testing Library
- ESLint (com regras de arquitetura), Prettier, Husky + lint-staged
- CI no GitHub Actions

## Como rodar

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm lint
pnpm typecheck
pnpm test
```

Se o `pnpm` falhar tentando baixar uma versão via Corepack, rode `corepack disable` e tente de novo.

## Arquitetura

Camadas em `src/`, com dependência em um único sentido (`presentation → infra/container → core`), reforçada pelo ESLint. Os detalhes estão em [`AGENTS.md`](./AGENTS.md).

## Design

Fonte de design: arquivo do Figma **PromptPlay** (`XlaPMyCdlj4hvI3k8eaaK6`).

- Páginas do Figma: `site` (telas) e `componente` (componentes do design system).
- Tokens em [`src/shared/styles/tokens.css`](./src/shared/styles/tokens.css): paleta bruta `--pp-*` e tokens semânticos no `@theme` do Tailwind (`bg-background`, `text-primary`, `font-display`, `text-label`...).
- Fontes: Montserrat Alternates (títulos e rótulos) e Space Mono (corpo).
- Breakpoints: `sm` 576px, `md` 768px, `lg` 992px, `xl` 1200px.
- Apenas tema escuro.

### Regra de ouro

Páginas só usam tokens e componentes do design system. O ESLint (`eslint.design-system.mjs`) barra cores hex/rgb/hsl e valores arbitrários do Tailwind (`w-[13px]`, `bg-[#fff]`) fora de `tokens.css`. Veja a seção "Design System" do [`AGENTS.md`](./AGENTS.md).

### Componentes

Em `src/presentation/components/`: `ui/` (`Button`, `DownloadButton`, `OptionCard`, `NavLink`, `SectionTitle`, `MoreLink`, `ThemeCard`, `Option`, `Card`, `Badge`, `PlatformCard`, `DownloadCta`, `DownloadMenu`, `LinkBar`, `FeatureRow`, `ThemePreview`, `Accordion`, `CommandTable`, `CommandChip`, `RichText`, `CodeBlock`, `Divider`) e `layout/` (`Container`, `Header`, `Footer`, `Brand`). Todos usam só tokens e têm testes ao lado.

Assets do Figma ficam em `public/assets/` (`icons/`, `brand/`, `hero/`, `themes/`, `decorations/` e `backgrounds/`). Para revisar visualmente tokens e componentes, rode `pnpm dev` e abra `/design-system` (a rota responde 404 em produção).

## Status

- [x] Scaffold do projeto
- [x] Tokens do design system
- [x] Componentes base
- [ ] ~~Code Connect~~ (indisponível no plano Starter do Figma)
- [x] Regras de enforcement do design system (ESLint)
- [x] Página `/comandos` (primeiro acesso e acordeões de Playback, Sources e Library)
- [x] Páginas: home (hero, temas, comandos e download)
- [x] Rota `/temas` (sem o bloco de forks no GitHub, à espera de dados reais)
- [x] Favicon, ícone de toque e imagem de compartilhamento; exemplos do boilerplate removidos
- [x] Seção de comandos na home (ícones provisórios do `lucide`)
- [x] Menu para celular e tablet (abaixo de `lg`)
- [x] Rota `/download` (links dos instaladores, repositório e termos pendentes)

## Downloads

Os botões de `/download` apontam para as releases de [`devevandro/prompt-play`](https://github.com/devevandro/prompt-play/releases). Ao publicar uma versão nova, atualize `appVersion` em `src/shared/config/releases.ts`. A página avisa que o app ainda não tem assinatura de código (`downloadPage.securityNotice`); remova o aviso quando ele for assinado.

## Deploy

Publicado no Coolify; cada merge na `main` dispara um deploy. Defina `NEXT_PUBLIC_SITE_URL` com o endereço público, disponível no build: sem ela, a imagem de compartilhamento aponta para `localhost`.

## Licença

[MIT](./LICENSE)
