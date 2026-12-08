import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DownloadMenu } from './download-menu'

describe('DownloadMenu', () => {
  it('lista os links alternativos', () => {
    render(<DownloadMenu placeholder="Selecione" options={[{ label: 'ARM', href: '/arm' }]} />)
    expect(screen.getByText('ARM').closest('a')).toHaveAttribute('href', '/arm')
  })

  it('avisa "Em breve" sem opções', () => {
    render(<DownloadMenu placeholder="Selecione" options={[]} />)
    expect(screen.getByText('Em breve')).toBeInTheDocument()
  })
})
