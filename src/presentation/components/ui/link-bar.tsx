import Image from 'next/image'
import { cn } from '@/shared/lib/cn'

export interface LinkBarProps {
  label: string
  /** Sem `href` o destino ainda não está disponível. */
  href?: string
  className?: string
}

/** Figma: barra "Baixar versão anterior". */
export function LinkBar({ label, href, className }: LinkBarProps) {
  const classes = cn(
    'flex items-center justify-between gap-4 rounded-md border border-neutral-40 bg-neutral-8 px-4 py-2 font-mono text-body text-foreground-soft',
    className,
  )

  return href ? (
    <a href={href} className={cn(classes, 'transition-colors hover:bg-primary-16')}>
      {label}
      <Image src="/assets/icons/north-east-soft.svg" alt="" width={10} height={10} />
    </a>
  ) : (
    <span aria-disabled="true" className={classes}>
      {label}
      <span className="text-caption text-foreground-muted uppercase">em breve</span>
    </span>
  )
}
