import { describe, expect, it } from 'vitest'
import { appVersion, releaseAsset } from './releases'
import { siteConfig } from './site'

describe('releases', () => {
  it('monta a URL do arquivo da versão atual', () => {
    expect(releaseAsset('win', 'exe')).toBe(
      `https://github.com/devevandro/prompt-play/releases/download/v${appVersion}/prompt-play-v${appVersion}-win.exe`,
    )
  })

  it('todas as plataformas têm link e opções', () => {
    for (const platform of siteConfig.downloadPage.platforms) {
      expect(platform.href).toMatch(/^https:\/\/github\.com\/devevandro\/prompt-play/)
      expect(platform.options.length).toBeGreaterThan(0)
    }
  })
})
