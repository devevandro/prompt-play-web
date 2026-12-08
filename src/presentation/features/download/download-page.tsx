'use client'

import Image from 'next/image'
import { useSyncExternalStore } from 'react'
import { Container } from '@/presentation/components/layout/container'
import { Divider } from '@/presentation/components/ui/divider'
import { DownloadButton } from '@/presentation/components/ui/download-button'
import { DownloadCta } from '@/presentation/components/ui/download-cta'
import { DownloadMenu, type DownloadMenuOption } from '@/presentation/components/ui/download-menu'
import { LinkBar } from '@/presentation/components/ui/link-bar'
import { PlatformCard } from '@/presentation/components/ui/platform-card'
import { SectionTitle } from '@/presentation/components/ui/section-title'
import { detectOs } from '@/shared/lib/detect-os'

export interface DownloadPlatform {
  slug: string
  /** `id` da âncora usada pelos links da home. */
  anchor: string
  title: string
  icon: string
  largeIcon: string
  tone: 'default' | 'alt'
  buttonLabel: string
  featuredLabel: string
  requirement: string
  featuredRequirement: string
  href?: string
  options: DownloadMenuOption[]
}

export interface DownloadPageProps {
  title: string
  description: string
  badge: string
  moreOptionsLabel: string
  menuPlaceholder: string
  /** Aviso sobre alertas do sistema na instalação, logo abaixo do download em destaque. */
  securityNotice: string
  previousVersion: { label: string; href?: string }
  platforms: DownloadPlatform[]
}

const subscribe = () => () => {}
const getOs = () => detectOs(window.navigator.userAgent)
const getServerOs = () => null

/** Rota "download": destaca o sistema do visitante e lista as demais plataformas. */
export function DownloadPage({
  title,
  description,
  badge,
  moreOptionsLabel,
  menuPlaceholder,
  securityNotice,
  previousVersion,
  platforms,
}: DownloadPageProps) {
  const os = useSyncExternalStore(subscribe, getOs, getServerOs)

  // Sem detecção (servidor, celular), o primeiro da lista fica em destaque, sem o selo.
  const index = Math.max(
    0,
    platforms.findIndex((platform) => platform.slug === os),
  )
  const featured = platforms[index]
  const others = [...platforms.slice(index + 1), ...platforms.slice(0, index)]

  const moreOptions = (platform: DownloadPlatform) => (
    <div className="flex flex-col gap-4">
      <p className="font-display text-small font-medium text-foreground-soft underline">
        {moreOptionsLabel}
      </p>
      <DownloadMenu placeholder={menuPlaceholder} options={platform.options} />
    </div>
  )

  return (
    <div className="relative isolate pt-20 pb-30">
      <Image src="/assets/backgrounds/download.svg" alt="" fill className="-z-10" />
      <Container className="flex flex-col gap-20">
        <SectionTitle as="h1" title={title} description={description} />

        {featured && (
          <div className="flex flex-col items-center gap-10">
            <PlatformCard
              key={featured.slug}
              id={featured.anchor}
              title={featured.title}
              icon={featured.largeIcon}
              badge={os === featured.slug ? badge : undefined}
              featured
            >
              <div className="flex flex-col gap-4">
                <DownloadCta label={featured.featuredLabel} href={featured.href} />
                <p className="font-display text-body font-medium text-accent">
                  {featured.featuredRequirement}
                </p>
              </div>
              {moreOptions(featured)}
            </PlatformCard>
            <p className="max-w-190 text-center text-small text-foreground-muted">
              {securityNotice}
            </p>
            <Divider className="w-full" />
          </div>
        )}

        <div className="flex flex-col gap-10">
          <ul className="grid gap-10 lg:grid-cols-3">
            {others.map((platform) => (
              <li key={platform.slug}>
                <PlatformCard id={platform.anchor} title={platform.title} icon={platform.icon}>
                  <div className="flex flex-col gap-4">
                    <DownloadButton
                      href={platform.href}
                      tone={platform.tone}
                      className="normal-case"
                    >
                      {platform.buttonLabel}
                    </DownloadButton>
                    <p className="text-small text-primary underline">{platform.requirement}</p>
                  </div>
                  {moreOptions(platform)}
                </PlatformCard>
              </li>
            ))}
          </ul>
          <Divider />
          <LinkBar label={previousVersion.label} href={previousVersion.href} />
        </div>
      </Container>
    </div>
  )
}
