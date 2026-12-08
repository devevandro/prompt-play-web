'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { buttonVariants } from '@/presentation/components/ui/button'
import { NavLink } from '@/presentation/components/ui/nav-link'
import { Brand } from './brand'
import { Container } from './container'

export interface HeaderLink {
  label: string
  href: string
}

export interface HeaderProps {
  links: HeaderLink[]
  cta: HeaderLink
  /** Href do link atual; por padrão, a rota aberta. */
  activeHref?: string
}

/**
 * Figma: menu/footer > menu. Abaixo de `lg` os links não cabem junto da marca e do CTA,
 * então vão para um menu que abre sob o cabeçalho; o CTA permanece.
 */
export function Header({ links, cta, activeHref }: HeaderProps) {
  const pathname = usePathname()
  const currentHref = activeHref ?? pathname
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const Icon = open ? X : Menu

  return (
    <header className="bg-background">
      <Container className="flex items-center justify-between gap-2 py-4 lg:gap-6">
        <Brand />
        <nav aria-label="Principal" className="flex items-center gap-2 lg:gap-10">
          <ul className="hidden items-center gap-10 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} active={link.href === currentHref}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link href={cta.href} className={buttonVariants({ size: 'md' })}>
            {cta.label}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((value) => !value)}
            className="flex size-10 items-center justify-center rounded-md text-foreground-muted transition-colors hover:text-primary lg:hidden"
          >
            <Icon aria-hidden className="size-6" />
          </button>
        </nav>
      </Container>
      <nav
        id="menu-movel"
        aria-label="Menu"
        hidden={!open}
        className="border-t border-border lg:hidden"
      >
        {open && (
          <Container className="py-2">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    active={link.href === currentHref}
                    onClick={() => setOpen(false)}
                    className="py-3"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Container>
        )}
      </nav>
    </header>
  )
}
