import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Badge } from './badge'

describe('Badge', () => {
  it('renderiza o texto', () => {
    render(<Badge>seu so</Badge>)
    expect(screen.getByText('seu so')).toBeInTheDocument()
  })
})
