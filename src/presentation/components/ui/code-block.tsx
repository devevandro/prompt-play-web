'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/shared/lib/cn'

/** Figma: bloco de sintaxe com botão de copiar. */
export function CodeBlock({ code, className }: { code: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
    } catch {
      // Sem permissão de área de transferência: o texto continua selecionável.
    }
  }

  return (
    <div className={cn('flex items-start gap-4 rounded-md bg-surface-alt p-4', className)}>
      <pre className="flex-1 overflow-x-auto overflow-y-hidden font-mono text-label text-foreground">
        <code>{code}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Copiado' : 'Copiar'}
        className="text-foreground-muted transition-colors hover:text-accent"
      >
        {copied ? (
          <Check aria-hidden className="size-5" />
        ) : (
          <Copy aria-hidden className="size-5" />
        )}
      </button>
    </div>
  )
}
