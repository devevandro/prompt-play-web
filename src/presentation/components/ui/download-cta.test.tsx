import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DownloadCta } from './download-cta'

describe('DownloadCta', () => {
  it('vira link quando há href', () => {
    render(<DownloadCta label="download para Windows" href="/arquivo" />)
    expect(screen.getByRole('link', { name: 'download para Windows' })).toHaveAttribute(
      'href',
      '/arquivo',
    )
  })

  it('avisa "em breve" sem href', () => {
    render(<DownloadCta label="download para Windows" />)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByText('em breve')).toBeInTheDocument()
  })
})
