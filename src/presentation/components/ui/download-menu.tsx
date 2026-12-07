import Image from 'next/image'
import { cn } from '@/shared/lib/cn'

export interface DownloadMenuOption {
  label: string
  href: string
}

export interface DownloadMenuProps {
  placeholder: string
  options: DownloadMenuOption[]
  className?: string
}

/** Figma: "drop menu". `<details>` nativo com os links de download alternativos. */
export function DownloadMenu({ placeholder, options, className }: DownloadMenuProps) {
  return (
    <details className={cn('group rounded-md border border-neutral-40 bg-neutral-16', className)}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-md px-4 py-2 font-mono text-body text-foreground-soft [&::-webkit-details-marker]:hidden">
        <span>{placeholder}</span>
        <Image
          src="/assets/icons/expand-more.svg"
          alt=""
          width={24}
          height={24}
          className="shrink-0 transition-transform group-open:rotate-180"
        />
      </summary>
      {options.length > 0 ? (
        <ul className="flex flex-col gap-1 pt-1">
          {options.map((option) => (
            <li key={option.href}>
              <a
                href={option.href}
                className="block px-4 py-2 font-mono text-body text-foreground transition-colors hover:bg-primary-40 hover:text-accent-soft"
              >
                {option.label}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-4 py-2 font-mono text-body text-foreground-muted">Em breve</p>
      )}
    </details>
  )
}
