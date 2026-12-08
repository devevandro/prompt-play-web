import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { siteConfig } from '@/shared/config/site'
import { ThemesPage } from './themes-page'

describe('ThemesPage', () => {
  it('mostra o destaque, os motivos e os demais temas', () => {
    render(<ThemesPage {...siteConfig.themesPage} />)
    expect(screen.getByRole('heading', { level: 1, name: 'temas' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Claude Code' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Fácil de ouvir' })).toBeInTheDocument()
    expect(screen.getByText('Dark Soul')).toBeInTheDocument()
  })
})
