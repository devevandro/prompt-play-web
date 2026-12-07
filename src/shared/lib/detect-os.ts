export type DesktopOs = 'windows' | 'macos' | 'linux'

/** Sistema de desktop a partir do user agent; `null` em celulares, tablets ou desconhecido. */
export function detectOs(userAgent: string): DesktopOs | null {
  // Android contém "Linux" e iOS contém "Mac OS X": descarte antes.
  if (/android|iphone|ipad|ipod|mobile/i.test(userAgent)) return null
  if (/windows/i.test(userAgent)) return 'windows'
  if (/mac os x|macintosh/i.test(userAgent)) return 'macos'
  if (/linux/i.test(userAgent)) return 'linux'
  return null
}
