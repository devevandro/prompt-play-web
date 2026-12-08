import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ThemePreview } from './theme-preview'

describe('ThemePreview', () => {
  it('mostra o título e a imagem', () => {
    render(<ThemePreview title="Tema" image={{ src: '/tema.png', alt: 'Captura' }} />)
    expect(screen.getByText('Tema')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Captura' })).toBeInTheDocument()
  })
})
