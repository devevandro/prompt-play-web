import { describe, expect, it } from 'vitest'
import { detectOs } from './detect-os'

describe('detectOs', () => {
  it.each([
    ['Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 'windows'],
    ['Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'macos'],
    ['Mozilla/5.0 (X11; Ubuntu; Linux x86_64)', 'linux'],
    ['Mozilla/5.0 (Linux; Android 14; Pixel 8) Mobile', null],
    ['Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)', null],
    ['', null],
  ])('%s -> %s', (userAgent, expected) => {
    expect(detectOs(userAgent)).toBe(expected)
  })
})
