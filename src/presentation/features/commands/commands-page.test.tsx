import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { siteConfig } from '@/shared/config/site'
import { CommandsPage } from './commands-page'

describe('CommandsPage', () => {
  it('preenche os três grupos sem deixar marcadores no texto', () => {
    const { container } = render(<CommandsPage {...siteConfig.commands} />)
    expect(screen.getAllByRole('table')).toHaveLength(4)
    expect(screen.getByText('settings radio.static off')).toBeInTheDocument()
    expect(container.textContent).not.toMatch(/\[\[|\{\{/)
  })
})
