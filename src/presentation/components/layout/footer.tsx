import Image from 'next/image'
import { NavLink } from '@/presentation/components/ui/nav-link'
import { Container } from './container'
import type { HeaderLink } from './header'

export interface FooterProps {
  links: HeaderLink[]
  legal: string
}

/** Figma: menu/footer > footer. Marca e links lado a lado no desktop, empilhados abaixo de `lg`. */
export function Footer({ links, legal }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-background pt-20 pb-8">
      <Container className="flex flex-col gap-10 lg:flex-row lg:justify-between">
        <div>
          <Image src="/assets/brand/logo-wordmark.svg" alt="PromptPlay" width={152} height={30} />
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="font-display text-lead font-medium text-foreground uppercase">
            Acessibilidade
          </h2>
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} tone="footer">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <p className="mt-16 text-center text-label text-foreground-muted">{legal}</p>

      <div className="pointer-events-none absolute bottom-7 left-7 hidden h-17 w-38 overflow-hidden md:block">
        <Image
          src="/assets/brand/footer-watermark.png"
          alt=""
          width={151}
          height={151}
          className="opacity-32"
        />
      </div>
    </footer>
  )
}
