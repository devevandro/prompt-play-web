import type { HTMLAttributes } from 'react'
import { cn } from '@/shared/lib/cn'

/** Selo em pílula (Figma: "seu so"). */
export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-accent px-4 py-1 font-mono text-body font-bold text-surface-teal uppercase',
        className,
      )}
      {...props}
    />
  )
}
