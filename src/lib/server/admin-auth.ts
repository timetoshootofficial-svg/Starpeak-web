import 'server-only'
import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

/**
 * Admin sign-in: one password, set as ADMIN_PASSWORD in Vercel.
 * A signed, httpOnly cookie keeps you signed in for 7 days. Changing the
 * password signs everyone out.
 */
const COOKIE = 'sp_admin'
const MAX_AGE = 60 * 60 * 24 * 7
const MIN_LENGTH = 8

function password(): string {
  return (process.env.ADMIN_PASSWORD || '').trim()
}

export function adminConfigured(): boolean {
  return password().length >= MIN_LENGTH
}

function key(): Buffer {
  return createHash('sha256')
    .update(`starpeak-admin:${password()}:${process.env.SUPABASE_SERVICE_ROLE_KEY || ''}`)
    .digest()
}

function sign(value: string): string {
  return createHmac('sha256', key()).update(value).digest('hex')
}

function sameText(a: string, b: string): boolean {
  const x = createHash('sha256').update(a).digest()
  const y = createHash('sha256').update(b).digest()
  return timingSafeEqual(x, y)
}

export function checkPassword(input: string): boolean {
  return adminConfigured() && sameText(input.trim(), password())
}

export async function startSession(): Promise<void> {
  const expires = String(Date.now() + MAX_AGE * 1000)
  ;(await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/admin',
    maxAge: MAX_AGE,
  })
}

export async function endSession(): Promise<void> {
  ;(await cookies()).set(COOKIE, '', { path: '/admin', maxAge: 0 })
}

export async function isAdmin(): Promise<boolean> {
  if (!adminConfigured()) return false
  const value = (await cookies()).get(COOKIE)?.value
  if (!value) return false
  const [expires, signature] = value.split('.')
  if (!expires || !signature || !/^\d+$/.test(expires) || Number(expires) < Date.now()) return false
  return sameText(signature, sign(expires))
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) throw new Error('Please sign in again.')
}
