import Image from 'next/image'
import { cn } from '@/shared/lib/cn'

export interface FeatureRowProps {
  title: string
  description: string
  image: { src: string; alt: string }
  /** Imagem à esquerda do texto em telas largas. */
  reverse?: boolean
  className?: string
}

/** Figma: blocos "fácil de ouvir", "rápido pra instalar" e "personalize". */
export function FeatureRow({
  title,
  description,
  image,
  reverse = false,
  className,
}: FeatureRowProps) {
  return (
    <article
      className={cn(
        'flex flex-col gap-8 rounded-lg bg-neutral-8 p-6 md:p-14 lg:flex-row lg:items-center',
        reverse && 'lg:flex-row-reverse',
        className,
      )}
    >
      <div className="flex flex-1 flex-col gap-4">
        <h2 className="font-display text-heading font-bold text-foreground">{title}</h2>
        <p className="text-body-lg text-foreground-subtle">{description}</p>
      </div>
      <Image
        src={image.src}
        alt={image.alt}
        width={1120}
        height={670}
        sizes="(min-width: 992px) 438px, 100vw"
        className="h-auto w-full lg:w-110"
      />
    </article>
  )
}
