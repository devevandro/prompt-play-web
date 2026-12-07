import Image from 'next/image'
import { cn } from '@/shared/lib/cn'

export interface DownloadCtaProps {
  label: string
  /** Sem `href` o download ainda não está disponível. */
  href?: string
  className?: string
}

/** Figma: botão grande de download do sistema detectado. */
export function DownloadCta({ label, href, className }: DownloadCtaProps) {
  const content = (
    <span className="flex h-14 w-full flex-wrap items-center justify-center gap-x-4 rounded-sm bg-accent px-4 font-display text-body font-bold text-surface-teal md:text-lead">
      {label}
      {href ? (
        <Image src="/assets/icons/download-dark.svg" alt="" width={24} height={24} />
      ) : (
        <span className="font-mono text-caption uppercase">em breve</span>
      )}
    </span>
  )
  const classes = cn('block w-full rounded-md border-4 border-accent p-2', className)

  return href ? (
    <a href={href} className={cn(classes, 'transition-shadow hover:shadow-glow-md')}>
      {content}
    </a>
  ) : (
    <span aria-disabled="true" className={classes}>
      {content}
    </span>
  )
}
