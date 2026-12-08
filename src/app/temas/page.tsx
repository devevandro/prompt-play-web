import type { Metadata } from 'next'
import { ThemesPage } from '@/presentation/features/themes/themes-page'
import { siteConfig } from '@/shared/config/site'

export const metadata: Metadata = { title: `Temas · ${siteConfig.name}` }

export default function Page() {
  return <ThemesPage {...siteConfig.themesPage} />
}
