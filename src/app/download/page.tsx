import type { Metadata } from 'next'
import { DownloadPage } from '@/presentation/features/download/download-page'
import { siteConfig } from '@/shared/config/site'

export const metadata: Metadata = { title: `Download · ${siteConfig.name}` }

export default function Page() {
  return <DownloadPage {...siteConfig.downloadPage} />
}
