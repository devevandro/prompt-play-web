import Image from 'next/image'
import { cn } from '@/shared/lib/cn'

export interface ThemePreviewProps {
  title: string
  image: { src: string; alt: string }
  className?: string
}

/** Figma: card de "mais temas" (captura do terminal + nome). */
export function ThemePreview({ title, image, className }: ThemePreviewProps) {
  return (
    <figure className={cn('flex flex-col gap-4', className)}>
      <Image
        src={image.src}
        alt={image.alt}
        width={720}
        height={434}
        sizes="(min-width: 992px) 360px, 100vw"
        className="h-auto w-full"
      />
      <figcaption className="flex items-center gap-2 font-display text-heading font-bold text-foreground">
        <Image src="/assets/icons/play-outline.svg" alt="" width={16} height={18} />
        {title}
      </figcaption>
    </figure>
  )
}
