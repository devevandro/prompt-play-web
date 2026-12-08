import { libraryNotes, libraryRows, playbackRows, sourceNotes, sourceRows } from './commands'
import { releaseAsset, releasesUrl, repositoryUrl } from './releases'

export const siteConfig = {
  name: 'PromptPlay',
  description: 'PromptPlay, seu terminal de áudios.',
  nav: [
    { label: 'Temas', href: '/temas' },
    { label: 'Comandos', href: '/comandos' },
    { label: 'Download', href: '/download' },
  ],
  cta: { label: 'Baixar app', href: '/download' },
  hero: {
    title: [
      { text: 'Controle sua ' },
      { text: 'mídia', accent: true },
      { text: ' como um ' },
      { text: 'desenvolvedor', accent: true },
    ],
    description:
      'A Terminal-First Media Platform uma plataforma criada para transformar música e entretenimento em uma experiência mais rápida, limpa e intuitiva.',
    cta: { label: 'Baixar para Windows', href: '/#download' },
    imageAlt: 'Notebook exibindo o terminal do PromptPlay',
  },
  themes: {
    title: 'Escolha seu tema',
    action: { label: 'ver mais opções', href: '/temas' },
    items: [
      {
        slug: 'tokyo-night',
        title: 'Tokyo Night',
        description: 'Cores vibrantes e um visual futurista.',
        image: '/assets/themes/tokyo-night.png',
        imageAlt: 'Terminal do PromptPlay com o tema Tokyo Night',
      },
      {
        slug: 'synthwave',
        title: 'Synthwave',
        description: 'Vibe retro-futurista com cores neon e um toque dos anos 90.',
        image: '/assets/themes/synthwave.png',
        imageAlt: 'Terminal do PromptPlay com o tema Synthwave',
      },
      {
        slug: 'claude-code',
        title: 'Claude Code',
        description: 'Tema moderno e minimalista focado na produtividade.',
        image: '/assets/themes/claude-code.png',
        imageAlt: 'Terminal do PromptPlay com o tema Claude Code',
      },
    ],
  },
  homeCommands: {
    title: 'comandos',
    action: { label: 'ver mais opções', href: '/comandos' },
    items: [
      {
        slug: 'radio',
        title: 'Rádio',
        description: 'Acessar o modo rádio;',
        icon: 'radio' as const,
      },
      {
        slug: 'radio-search',
        title: 'Rádio search',
        description: 'Pesquise por: estado, cidade, região e nome;',
        icon: 'search' as const,
      },
      {
        slug: 'add-radio',
        title: 'Add rádio',
        description: 'Para add, digite: radio add + o número da rádio;',
        icon: 'add' as const,
      },
      {
        slug: 'radio-pin',
        title: 'Rádio pin',
        description: 'Fixar a rádio na listagem principal;',
        icon: 'pin' as const,
      },
      {
        slug: 'volume',
        title: 'Volume',
        description: 'Manipular o volume, basta digitar Vol + N°;',
        icon: 'volume' as const,
      },
      {
        slug: 'fechar-abas',
        title: 'Fechar abas',
        description: 'Sair das abas de listagem;',
        icon: 'closeTabs' as const,
      },
      {
        slug: 'exit',
        title: 'Exit',
        description: 'Retornar para a home;',
        icon: 'exit' as const,
      },
      {
        slug: 'quit',
        title: 'Quit',
        description: 'Fechar o programa;',
        icon: 'quit' as const,
      },
    ],
  },
  themesPage: {
    title: 'temas',
    description: 'Personalize suas emoções, viva essa experiência',
    featured: {
      title: 'Claude Code',
      text: [
        { text: 'Um tema ' },
        { text: 'moderno', accent: true },
        { text: ' e ' },
        { text: 'minimalista', accent: true },
        { text: ' baseado no estilo ' },
        { text: 'claude', underline: true },
        { text: ', cores suaves, alto contraste e foco total na sua ' },
        { text: 'produtividade', accent: true },
        { text: '.' },
      ],
      image: {
        src: '/assets/themes/claude-code-large.png',
        alt: 'Terminal do PromptPlay com o tema Claude Code',
      },
    },
    features: [
      {
        slug: 'ouvir',
        title: 'Fácil de ouvir',
        description:
          'O PromptPlay facilita sua navegação através das rádios e músicas do seu PC, viaje pelas ondas com o Claude Code, interface moderna e neutra, cores e swing de pura melodia e bem-estar.',
        image: {
          src: '/assets/themes/claude-code-large.png',
          alt: 'Terminal do PromptPlay com o tema Claude Code',
        },
      },
      {
        slug: 'instalar',
        title: 'Rápido pra instalar',
        description:
          'Faça o fork do repositório no Git e obtenha o PromptPlay, rápido, fácil e sem complicações para a sua instalação, siga os passos e em minutos você estará on-line.',
        image: {
          src: '/assets/themes/claude-code-large.png',
          alt: 'Terminal do PromptPlay com o tema Claude Code',
        },
      },
      {
        slug: 'personalize',
        title: 'Personalize',
        description:
          'O PromptPlay disponibiliza versões que compõem seu dia, tentando te colocar na vibe certa para a ocasião, seja ela de trabalho ou de relaxamento, conecte suas emoções e deixe com a sua cara.',
        image: {
          src: '/assets/themes/claude-code-large.png',
          alt: 'Terminal do PromptPlay com o tema Claude Code',
        },
      },
    ],
    more: {
      title: 'mais temas',
      description: 'Personalize suas emoções, viva essa experiência',
      items: [
        {
          slug: 'dark-soul',
          title: 'Dark Soul',
          image: {
            src: '/assets/themes/dark-soul-large.png',
            alt: 'Terminal do PromptPlay com o tema Dark Soul',
          },
        },
        {
          slug: 'tokyo-night',
          title: 'Tokyo Night',
          image: {
            src: '/assets/themes/tokyo-night-large.png',
            alt: 'Terminal do PromptPlay com o tema Tokyo Night',
          },
        },
        {
          slug: 'synthwave',
          title: 'Synthwave',
          image: {
            src: '/assets/themes/synthwave-large.png',
            alt: 'Terminal do PromptPlay com o tema Synthwave',
          },
        },
      ],
    },
  },
  download: {
    title: 'download',
    action: { label: 'ver mais opções', href: '/download' },
    items: [
      {
        slug: 'windows',
        title: 'Windows',
        description: 'Requer Windows 10,11 (x64/ram)',
        icon: '/assets/icons/windows.svg',
        href: '/download#windows',
      },
      {
        slug: 'macos',
        title: 'macOS',
        description: '.Dmg, .Zip',
        icon: '/assets/icons/apple.svg',
        href: '/download#macos',
      },
      {
        slug: 'linux',
        title: 'Linux',
        description: '.AppImage, .Deb, .Rpm',
        icon: '/assets/icons/linux.svg',
        href: '/download#linux',
      },
      {
        slug: 'source',
        title: 'Código-fonte',
        description: 'Repositório Público',
        icon: '/assets/icons/github.svg',
        href: '/download#codigo-fonte',
      },
    ],
  },
  downloadPage: {
    title: 'download',
    description:
      'Detectamos o seu sistema, faça o download abaixo, selecione a melhor opção ou verifique outras opções de download.',
    badge: 'seu so',
    moreOptionsLabel: 'Outras opções de downloads',
    menuPlaceholder: 'Selecione outra opção',
    securityNotice:
      'O Prompt Play é open source e ainda não tem assinatura de código: o Windows SmartScreen e o Gatekeeper do macOS podem exibir alertas de segurança na instalação.',
    previousVersion: { label: 'Baixar versão anterior', href: releasesUrl },
    platforms: [
      {
        slug: 'windows',
        anchor: 'windows',
        title: 'Windows',
        icon: '/assets/icons/windows-card.svg',
        largeIcon: '/assets/icons/windows-large.svg',
        tone: 'default' as const,
        buttonLabel: 'Windows',
        featuredLabel: 'download para Windows',
        requirement: 'Requer Windows 10 ou superior',
        featuredRequirement: 'Requer Windows 10, 11 (x64/RAM)',
        href: releaseAsset('win', 'exe'),
        options: [
          { label: 'Portátil (.exe)', href: releaseAsset('win', 'exe') },
          { label: 'Compactado (.zip)', href: releaseAsset('win', 'zip') },
        ],
      },
      {
        slug: 'macos',
        anchor: 'macos',
        title: 'macOS',
        icon: '/assets/icons/apple.svg',
        largeIcon: '/assets/icons/apple-large.svg',
        tone: 'default' as const,
        buttonLabel: 'Mac (.dmg)',
        featuredLabel: 'download para macOS',
        requirement: 'Requer macOS 12.0 ou superior',
        featuredRequirement: 'Requer macOS 12.0 ou superior',
        href: releaseAsset('mac', 'dmg'),
        options: [
          { label: 'Imagem de disco (.dmg)', href: releaseAsset('mac', 'dmg') },
          { label: 'Compactado (.zip)', href: releaseAsset('mac', 'zip') },
        ],
      },
      {
        slug: 'linux',
        anchor: 'linux',
        title: 'Linux',
        icon: '/assets/icons/linux.svg',
        largeIcon: '/assets/icons/linux.svg',
        tone: 'alt' as const,
        buttonLabel: 'Debian/Ubuntu',
        featuredLabel: 'download para Linux',
        requirement: 'Requerimentos para Linux',
        featuredRequirement: 'Requerimentos para Linux',
        href: releaseAsset('linux', 'deb'),
        options: [
          { label: 'Debian/Ubuntu (.deb)', href: releaseAsset('linux', 'deb') },
          { label: 'Fedora/RHEL (.rpm)', href: releaseAsset('linux', 'rpm') },
          { label: 'AppImage', href: releaseAsset('linux', 'AppImage') },
          { label: 'FreeBSD (.freebsd)', href: releaseAsset('linux', 'freebsd') },
        ],
      },
      {
        slug: 'source',
        anchor: 'codigo-fonte',
        title: 'Código-fonte',
        icon: '/assets/icons/github.svg',
        largeIcon: '/assets/icons/github.svg',
        tone: 'alt' as const,
        buttonLabel: 'Repositório público',
        featuredLabel: 'ver código-fonte',
        requirement: 'Ver repositório no GitHub',
        featuredRequirement: 'Ver repositório no GitHub',
        href: repositoryUrl,
        options: [
          { label: 'Repositório no GitHub', href: repositoryUrl },
          { label: 'Todas as versões', href: releasesUrl },
        ],
      },
    ],
  },
  legal: 'Alguns direitos reservados',
  commands: {
    title: 'comandos',
    description: 'Referência dos comandos aceitos pela entrada de terminal do Prompt Play.',
    firstAccess: {
      title: 'Primeiro acesso',
      headers: ['Comando', 'Descrição'] as [string, string],
      rows: [
        { commands: ['music'], description: 'Abre o player na biblioteca de músicas locais.' },
        {
          commands: ['radio', 'fm'],
          description: 'Abre o player em transmissões de rádio FM e rádios da internet.',
        },
        {
          commands: ['exit'],
          description: 'Mantém o aplicativo na tela inicial de primeiro acesso.',
        },
        { commands: ['quit'], description: 'Fecha o aplicativo.' },
        { commands: ['help'], description: 'Exibe a dica de primeiro acesso.' },
      ],
    },
    groups: [
      {
        slug: 'playback',
        title: 'Playback',
        summary: 'Playback são comandos pra você navegar no PromptPlay',
        rows: playbackRows,
      },
      {
        slug: 'sources',
        title: 'Sources',
        summary: 'Os comandos específicos da fonte só funcionam no modo ativo',
        rows: sourceRows,
        notes: sourceNotes,
      },
      {
        slug: 'library',
        title: 'Library',
        summary: 'Comandos para ver quais são suas rádios na sua biblioteca',
        rows: libraryRows,
        notes: libraryNotes,
      },
    ],
  },
}
