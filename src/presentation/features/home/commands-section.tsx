import {
  CirclePlus,
  LogIn,
  LogOut,
  Pin,
  Radio,
  Search,
  SquareX,
  Volume2,
  type LucideIcon,
} from 'lucide-react'
import { Container } from '@/presentation/components/layout/container'
import { OptionCard } from '@/presentation/components/ui/option-card'
import { SectionTitle } from '@/presentation/components/ui/section-title'

// Provisório: equivalentes do lucide até os SVGs do Figma serem exportados.
const icons = {
  radio: Radio,
  search: Search,
  add: CirclePlus,
  pin: Pin,
  volume: Volume2,
  closeTabs: SquareX,
  exit: LogIn,
  quit: LogOut,
} satisfies Record<string, LucideIcon>

export interface HomeCommandItem {
  slug: string
  title: string
  description: string
  icon: keyof typeof icons
}

export interface CommandsSectionProps {
  title: string
  action: { label: string; href: string }
  items: HomeCommandItem[]
}

/** Home > "comandos": título com link e duas linhas de 4 cards, todos levando à página de comandos. */
export function CommandsSection({ title, action, items }: CommandsSectionProps) {
  return (
    <section id="comandos" className="bg-background py-30">
      <Container className="flex flex-col gap-9">
        <SectionTitle title={title} action={action} />
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = icons[item.icon]
            return (
              <li key={item.slug}>
                <OptionCard
                  className="h-full"
                  href={action.href}
                  title={item.title}
                  description={item.description}
                  icon={<Icon className="size-6" />}
                />
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
