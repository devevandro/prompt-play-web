import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { FeatureRow } from './feature-row'

describe('FeatureRow', () => {
  it('mostra o título e a imagem', () => {
    render(
      <FeatureRow title="Tema" description="Texto" image={{ src: '/tema.png', alt: 'Captura' }} />,
    )
    expect(screen.getByText('Tema')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Captura' })).toBeInTheDocument()
  })
})
