import Image from 'next/image'
import { Container } from '@/presentation/components/layout/container'
import { FeatureRow } from '@/presentation/components/ui/feature-row'
import { SectionTitle } from '@/presentation/components/ui/section-title'
import { ThemePreview } from '@/presentation/components/ui/theme-preview'
import { cn } from '@/shared/lib/cn'

interface Picture {
  src: string
  alt: string
}

export interface ThemesPageProps {
  title: string
  description: string
  featured: {
    title: string
    text: { text: string; accent?: boolean; underline?: boolean }[]
    image: Picture
  }
  features: { slug: string; title: string; description: string; image: Picture }[]
  more: {
    title: string
    description: string
    items: { slug: string; title: string; image: Picture }[]
  }
}

/** Rota "temas": tema em destaque, motivos para usar e os demais temas. */
export function ThemesPage({ title, description, featured, features, more }: ThemesPageProps) {
  return (
    <div className="relative isolate overflow-hidden pt-20 pb-30">
      <Image src="/assets/backgrounds/download.svg" alt="" fill className="-z-10" />
      <Container className="flex flex-col gap-30">
        <div className="flex flex-col gap-20">
          <SectionTitle as="h1" title={title} description={description} />

          <section aria-labelledby="tema-destaque" className="grid gap-10 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h2
                id="tema-destaque"
                className="font-display text-title font-bold tracking-normal text-cyan md:text-featured"
              >
                {featured.title}
              </h2>
              <p className="text-lead text-foreground-muted">
                {featured.text.map((part) => (
                  <span
                    key={part.text}
                    className={cn(part.accent && 'text-primary', part.underline && 'underline')}
                  >
                    {part.text}
                  </span>
                ))}
              </p>
            </div>
            <div className="relative isolate">
              <div aria-hidden className="absolute -inset-40 -z-10 bg-spotlight" />
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                width={1120}
                height={670}
                sizes="(min-width: 992px) 560px, 100vw"
                className="h-auto w-full"
                priority
              />
            </div>
          </section>

          {features.map((feature, index) => (
            <FeatureRow
              key={feature.slug}
              title={feature.title}
              description={feature.description}
              image={feature.image}
              reverse={index % 2 === 1}
            />
          ))}
        </div>

        <section className="flex flex-col gap-16">
          <SectionTitle title={more.title} description={more.description} />
          <ul className="grid gap-10 md:grid-cols-3">
            {more.items.map((item) => (
              <li key={item.slug}>
                <ThemePreview title={item.title} image={item.image} />
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  )
}
