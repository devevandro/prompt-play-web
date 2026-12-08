import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { siteConfig } from '@/shared/config/site'
import { DownloadPage } from './download-page'

const headings = () => screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)

describe('DownloadPage', () => {
  afterEach(() => vi.restoreAllMocks())

  it('destaca o sistema detectado e rotaciona os demais', () => {
    vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue('Macintosh; Intel Mac OS X')
    render(<DownloadPage {...siteConfig.downloadPage} />)
    expect(headings()).toEqual(['macOS', 'Linux', 'Código-fonte', 'Windows'])
    expect(screen.getByText('seu so')).toBeInTheDocument()
  })

  it('sem detecção mostra Windows em destaque e sem selo', () => {
    vi.spyOn(window.navigator, 'userAgent', 'get').mockReturnValue('desconhecido')
    render(<DownloadPage {...siteConfig.downloadPage} />)
    expect(headings()).toEqual(['Windows', 'macOS', 'Linux', 'Código-fonte'])
    expect(screen.queryByText('seu so')).not.toBeInTheDocument()
  })
})
