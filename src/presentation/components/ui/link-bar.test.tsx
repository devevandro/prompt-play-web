import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LinkBar } from './link-bar'

describe('LinkBar', () => {
  it('vira link quando há href', () => {
    render(<LinkBar label="Baixar versão anterior" href="/arquivo" />)
    expect(screen.getByRole('link', { name: 'Baixar versão anterior' })).toHaveAttribute(
      'href',
      '/arquivo',
    )
  })

  it('avisa "em breve" sem href', () => {
    render(<LinkBar label="Baixar versão anterior" />)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByText('em breve')).toBeInTheDocument()
  })
})
