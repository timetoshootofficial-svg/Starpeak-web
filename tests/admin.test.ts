import { afterEach, describe, expect, it } from 'vitest'
import { adminConfigured, checkPassword } from '@/lib/server/admin-auth'
import { isSupportedVideoUrl } from '@/lib/video'

describe('admin password', () => {
  afterEach(() => {
    delete process.env.ADMIN_PASSWORD
  })

  it('is off until a password of 8+ characters is set', () => {
    expect(adminConfigured()).toBe(false)
    expect(checkPassword('')).toBe(false)
    process.env.ADMIN_PASSWORD = 'short'
    expect(adminConfigured()).toBe(false)
    expect(checkPassword('short')).toBe(false)
  })

  it('accepts only the exact password', () => {
    process.env.ADMIN_PASSWORD = 'correct-horse-battery'
    expect(adminConfigured()).toBe(true)
    expect(checkPassword('correct-horse-battery')).toBe(true)
    expect(checkPassword('  correct-horse-battery  ')).toBe(true)
    expect(checkPassword('correct-horse')).toBe(false)
    expect(checkPassword('')).toBe(false)
  })
})

describe('hero film links', () => {
  it('accepts YouTube and Vimeo links, including Vimeo share links', () => {
    for (const url of [
      'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      'https://youtu.be/dQw4w9WgXcQ',
      'https://vimeo.com/1250249305',
      'https://vimeo.com/1250249305/882c5fa3e6',
      'https://vimeo.com/share/261068ba-f022-4b38-8cf8-19fad7dbb053',
    ]) expect(isSupportedVideoUrl(url)).toBe(true)
  })

  it('rejects anything else', () => {
    for (const url of ['', 'hello', 'https://example.com/video.mp4', 'javascript:alert(1)', 'https://vimeo.com/channels'])
      expect(isSupportedVideoUrl(url)).toBe(false)
  })
})
