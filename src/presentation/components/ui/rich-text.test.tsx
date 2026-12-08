import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RichText } from './rich-text'

describe('RichText', () => {
  it('destaca os trechos marcados sem mostrar os marcadores', () => {
    const { container } = render(<RichText text="Use [[radio add]] ou {{(PIN: NUMBER)}}." />)
    expect(container).toHaveTextContent('Use radio add ou (PIN: NUMBER).')
    expect(screen.getByText('radio add')).toHaveClass('underline')
    expect(screen.getByText('(PIN: NUMBER)')).not.toHaveClass('underline')
  })

  it('mantém colchetes do argumento dentro do destaque', () => {
    render(<RichText text="use [[radio add [number]]] agora" />)
    expect(screen.getByText('radio add [number]')).toHaveClass('underline')
  })
})
