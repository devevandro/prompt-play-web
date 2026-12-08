import { Container } from '@/presentation/components/layout/container'
import { Accordion } from '@/presentation/components/ui/accordion'
import { CodeBlock } from '@/presentation/components/ui/code-block'
import { CommandTable, type CommandRow } from '@/presentation/components/ui/command-table'
import { Divider } from '@/presentation/components/ui/divider'
import { RichText } from '@/presentation/components/ui/rich-text'
import { SectionTitle } from '@/presentation/components/ui/section-title'

export interface CommandGroup {
  slug: string
  title: string
  summary: string
  rows?: CommandRow[]
  /** Explicações abaixo da tabela: parágrafos (com `RichText`) ou blocos de código. */
  notes?: (string | { code: string })[]
}

export interface CommandsPageProps {
  title: string
  description: string
  firstAccess: { title: string; headers: [string, string]; rows: CommandRow[] }
  groups: CommandGroup[]
}

/** Página "comandos": tabela de primeiro acesso + grupos em acordeão (playback, sources, library). */
export function CommandsPage({ title, description, firstAccess, groups }: CommandsPageProps) {
  return (
    <div className="bg-hero pt-20 pb-40">
      <Container className="flex flex-col gap-20">
        <SectionTitle as="h1" title={title} description={description} />

        <section aria-labelledby="primeiro-acesso" className="flex flex-col gap-10">
          <SectionTitle id="primeiro-acesso" as="h2" variant="subtitle" title={firstAccess.title} />
          <CommandTable headers={firstAccess.headers} rows={firstAccess.rows} />
          <Divider />
        </section>

        {groups.map((group, index) => (
          <section key={group.slug} aria-labelledby={group.slug} className="flex flex-col gap-10">
            <SectionTitle id={group.slug} as="h2" variant="subtitle" title={group.title} />
            <Accordion summary={group.summary}>
              {group.rows && <CommandTable headers={firstAccess.headers} rows={group.rows} />}
              {group.notes && (
                <div className="flex flex-col gap-6 px-4 pt-10 text-label text-foreground">
                  {group.notes.map((note) =>
                    typeof note === 'string' ? (
                      <p key={note}>
                        <RichText text={note} />
                      </p>
                    ) : (
                      <CodeBlock key={note.code} code={note.code} />
                    ),
                  )}
                </div>
              )}
            </Accordion>
            {index < groups.length - 1 && <Divider />}
          </section>
        ))}
      </Container>
    </div>
  )
}
