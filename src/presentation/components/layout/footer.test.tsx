import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Footer } from './footer'

describe('Footer', () => {
  it('renderiza links e texto legal, sem dados de contato', () => {
    render(
      <Footer links={[{ label: 'Temas', href: '/temas' }]} legal="Alguns direitos reservados" />,
    )
    expect(screen.getByRole('heading', { name: 'Acessibilidade' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Temas' })).toHaveAttribute('href', '/temas')
    expect(screen.getByText('Alguns direitos reservados')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Contato' })).not.toBeInTheDocument()
  })
})
