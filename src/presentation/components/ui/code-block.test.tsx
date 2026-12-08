import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CodeBlock } from './code-block'

describe('CodeBlock', () => {
  afterEach(() => vi.restoreAllMocks())

  it('copia o código e confirma', async () => {
    const write = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    render(<CodeBlock code="radio add" />)
    fireEvent.click(screen.getByRole('button', { name: 'Copiar' }))
    expect(write).toHaveBeenCalledWith('radio add')
    expect(await screen.findByRole('button', { name: 'Copiado' })).toBeInTheDocument()
  })
})
