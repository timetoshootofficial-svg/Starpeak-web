import { expect, it, vi } from 'vitest'
it('builds a wa.me link', async () => {
  vi.stubEnv('NEXT_PUBLIC_WHATSAPP_NUMBER', '+91 98765-43210')
  const { whatsappLink } = await import('@/config/site')
  expect(whatsappLink()).toBe('https://wa.me/919876543210')
  expect(whatsappLink('Hi there\nName: A & B')).toBe('https://wa.me/919876543210?text=Hi%20there%0AName%3A%20A%20%26%20B')
})
