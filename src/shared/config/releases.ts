/** Versão publicada do app. Ao lançar outra, atualize aqui: os links de download derivam dela. */
export const appVersion = '1.5.0'

export const repositoryUrl = 'https://github.com/devevandro/prompt-play'
export const releasesUrl = `${repositoryUrl}/releases`

/** URL de um arquivo da release, no padrão `prompt-play-v<versão>-<sistema>.<extensão>`. */
export function releaseAsset(os: 'win' | 'mac' | 'linux', extension: string) {
  return `${releasesUrl}/download/v${appVersion}/prompt-play-v${appVersion}-${os}.${extension}`
}
