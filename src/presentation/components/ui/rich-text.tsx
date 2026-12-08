import { Fragment } from 'react'

const MARKS = /(\[\[.+?\]\](?!\])|\{\{.+?\}\})/

/**
 * Texto com os destaques do Figma, marcados na própria string:
 * `[[termo]]` fica em destaque sublinhado e `{{sintaxe}}` só em destaque.
 */
export function RichText({ text }: { text: string }) {
  return text.split(MARKS).map((part, index) => {
    if (part.startsWith('[[')) {
      return (
        <span key={index} className="text-accent underline">
          {part.slice(2, -2)}
        </span>
      )
    }
    if (part.startsWith('{{')) {
      return (
        <span key={index} className="text-accent">
          {part.slice(2, -2)}
        </span>
      )
    }
    return <Fragment key={index}>{part}</Fragment>
  })
}
