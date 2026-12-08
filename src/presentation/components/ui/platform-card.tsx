import { cva } from 'class-variance-authority'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'
import { Badge } from './badge'

const platformCardVariants = cva('flex w-full flex-col border border-border bg-primary-8', {
  variants: {
    featured: {
      true: 'max-w-190 gap-6 rounded-lg px-6 py-10 shadow-glow-soft md:px-20',
      false: 'h-full gap-8 rounded-md p-8',
    },
  },
})

export interface PlatformCardProps {
  id?: string
  title: string
  icon: string
  featured?: boolean
  badge?: string
  children: ReactNode
  className?: string
}

/** Figma: "card_download" (destaque do sistema detectado e cards das outras plataformas). */
export function PlatformCard({
  id,
  title,
  icon,
  featured = false,
  badge,
  children,
  className,
}: PlatformCardProps) {
  const size = featured ? 48 : 24

  return (
    <article id={id} className={cn(platformCardVariants({ featured }), className)}>
      <header className="flex items-end justify-between gap-4">
        <h2
          className={cn(
            'flex items-end font-display font-semibold text-foreground',
            featured ? 'gap-1 text-heading' : 'gap-3 text-lead',
          )}
        >
          <Image
            src={icon}
            alt=""
            width={size}
            height={size}
            className={cn('object-contain', featured ? 'size-12' : 'size-7.5')}
          />
          {title}
        </h2>
        {badge && <Badge>{badge}</Badge>}
      </header>
      {children}
    </article>
  )
}
