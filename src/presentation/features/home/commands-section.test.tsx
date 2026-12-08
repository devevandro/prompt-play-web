import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { siteConfig } from '@/shared/config/site'
import { CommandsSection } from './commands-section'

describe('CommandsSection', () => {
  it('renderiza os 8 comandos, todos levando para /comandos', () => {
    const { container } = render(<CommandsSection {...siteConfig.homeCommands} />)
    expect(screen.getByRole('heading', { level: 2, name: 'comandos' })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(8)
    const hrefs = screen.getAllByRole('link').map((link) => link.getAttribute('href'))
    expect(new Set(hrefs)).toEqual(new Set(['/comandos']))
    expect(container.querySelector('section#comandos')).not.toBeNull()
  })
})
