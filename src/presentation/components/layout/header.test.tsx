import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Header } from './header'

const links = [
  { label: 'Temas', href: '/#temas' },
  { label: 'Download', href: '/#download' },
]

describe('Header', () => {
  it('renderiza marca, links e CTA', () => {
    render(<Header links={links} cta={{ label: 'Baixar app', href: '/#download' }} />)
    expect(screen.getByRole('navigation', { name: 'Principal' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Temas' })).toHaveAttribute('href', '/#temas')
    expect(screen.getByRole('link', { name: 'Baixar app' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'PromptPlay' })).toHaveAttribute('href', '/')
  })

  it('marca o link ativo', () => {
    render(<Header links={links} cta={{ label: 'Baixar app', href: '#' }} activeHref="/#temas" />)
    expect(screen.getByRole('link', { name: 'Temas' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Download' })).not.toHaveAttribute('aria-current')
  })

  it('abre o menu de celular e fecha ao escolher um link ou apertar Escape', () => {
    render(<Header links={links} cta={{ label: 'Baixar app', href: '#' }} />)
    const toggle = () => screen.getByRole('button', { name: /menu/ })
    expect(screen.queryByRole('navigation', { name: 'Menu' })).not.toBeInTheDocument()

    fireEvent.click(toggle())
    expect(toggle()).toHaveAttribute('aria-expanded', 'true')
    const menu = screen.getByRole('navigation', { name: 'Menu' })
    fireEvent.click(within(menu).getByRole('link', { name: 'Temas' }))
    expect(toggle()).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle())
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(toggle()).toHaveAttribute('aria-expanded', 'false')
  })
})
