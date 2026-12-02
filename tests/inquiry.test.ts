import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { POST as inquiry } from '@/app/api/project/inquiry/route'
import { validateProjectInquiry } from '@/shared/validation'
import { newReference } from '@/lib/server/reference'

const VALID = {
  name: 'Ravi',
  companyName: 'Ravi Motors',
  email: 'ravi@motors.in',
  phone: '+91 98765 43210',
  selectedPackage: 'Not sure yet',
  projectDescription: 'A launch film for our new showroom opening next month.',
  preferredTimeline: 'Flexible',
}

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://site.test/api/project/inquiry', {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

describe('consultation form validation', () => {
  it('accepts a complete form and normalises the phone', () => {
    const r = validateProjectInquiry(VALID)
    expect(r.ok).toBe(true)
    if (r.ok) expect(r.data.phone).toBe('+919876543210')
  })

  it('flags every missing field', () => {
    const r = validateProjectInquiry({})
    expect(r.ok).toBe(false)
    if (!r.ok)
      expect(Object.keys(r.errors).sort()).toEqual(
        ['companyName', 'email', 'name', 'phone', 'preferredTimeline', 'projectDescription', 'selectedPackage'],
      )
  })

  it('requires a known package and timeline', () => {
    const r = validateProjectInquiry({ ...VALID, selectedPackage: 'Gold Package', preferredTimeline: 'Yesterday' })
    expect(r.ok).toBe(false)
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(['preferredTimeline', 'selectedPackage'])
  })
})

describe('references', () => {
  it('are generated in the expected format', () => {
    for (let i = 0; i < 50; i++) expect(newReference('SPP')).toMatch(/^SPP-[A-HJ-NP-Z2-9]{10}$/)
  })
})

describe('inquiry endpoint', () => {
  const clear = () => {
    delete process.env.SUPABASE_URL
    delete process.env.SUPABASE_SERVICE_ROLE_KEY
  }

  describe('without a database', () => {
    beforeEach(clear)
    it('says it is not configured', async () => {
      expect((await inquiry(post(VALID))).status).toBe(503)
    })
  })

  describe('with a database configured (no database calls reached)', () => {
    beforeEach(() => {
      process.env.SUPABASE_URL = 'https://example.supabase.co'
      process.env.SUPABASE_SERVICE_ROLE_KEY = 'service-role'
    })
    afterEach(clear)

    it('rejects invalid details', async () => {
      const res = await inquiry(post({ name: 'A' }))
      expect(res.status).toBe(422)
      const body = (await res.json()) as { fieldErrors: Record<string, string> }
      expect(body.fieldErrors.email).toBeDefined()
    })

    it('rejects bot submissions caught by the honeypot', async () => {
      expect((await inquiry(post({ ...VALID, website: 'spam' }))).status).toBe(400)
    })

    it('rejects cross-site requests', async () => {
      expect((await inquiry(post(VALID, { origin: 'https://evil.test' }))).status).toBe(403)
    })

    it('rejects non-JSON bodies', async () => {
      expect((await inquiry(post('hello'))).status).toBe(400)
    })
  })
})
