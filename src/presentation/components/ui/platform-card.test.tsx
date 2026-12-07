import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PlatformCard } from './platform-card'

describe('PlatformCard', () => {
  it('mostra título, selo e conteúdo', () => {
    render(
      <PlatformCard title="Windows" icon="/assets/icons/windows.svg" badge="seu so" featured>
        conteúdo
      </PlatformCard>,
    )
    expect(screen.getByRole('heading', { name: 'Windows' })).toBeInTheDocument()
    expect(screen.getByText('seu so')).toBeInTheDocument()
    expect(screen.getByText('conteúdo')).toBeInTheDocument()
  })
})
