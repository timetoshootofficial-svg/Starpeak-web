'use server'

import { revalidatePath, updateTag } from 'next/cache'
import { checkPassword, endSession, requireAdmin, startSession } from '@/lib/server/admin-auth'
import { adminStore, isLeadStatus, type AdminStore } from '@/lib/server/admin-store'
import { HERO_FILMS_TAG } from '@/lib/server/hero-films'
import { isSupportedVideoUrl } from '@/lib/video'

export interface FormState {
  error?: string
  ok?: boolean
}

function text(form: FormData, name: string, max: number): string {
  const v = form.get(name)
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

async function store(): Promise<AdminStore> {
  await requireAdmin()
  const s = adminStore()
  if (!s) throw new Error('The database is not connected.')
  return s
}

/** Makes the live home page show the new film list on its next visit. */
function publishFilmChanges() {
  updateTag(HERO_FILMS_TAG)
  revalidatePath('/')
  revalidatePath('/admin')
}

// ── Sign in / out ────────────────────────────────────────────────────────────

export async function login(_prev: FormState, form: FormData): Promise<FormState> {
  if (!checkPassword(text(form, 'password', 200))) {
    // Slow down password guessing.
    await new Promise((r) => setTimeout(r, 1000))
    return { error: 'That password is not correct.' }
  }
  await startSession()
  revalidatePath('/admin')
  return { ok: true }
}

export async function logout(): Promise<void> {
  await endSession()
  revalidatePath('/admin')
}

// ── Leads ────────────────────────────────────────────────────────────────────

export async function setLeadStatus(id: string, status: string): Promise<void> {
  if (!isLeadStatus(status)) throw new Error('Unknown status.')
  await (await store()).setLeadStatus(id, status)
  revalidatePath('/admin')
}

// ── Hero films ───────────────────────────────────────────────────────────────

export async function addFilm(_prev: FormState, form: FormData): Promise<FormState> {
  const s = await store()
  const video_url = text(form, 'videoUrl', 500)
  if (!isSupportedVideoUrl(video_url)) {
    return { error: 'Please paste a YouTube or Vimeo link, for example https://vimeo.com/123456789.' }
  }
  try {
    await s.addFilm({
      video_url,
      title: text(form, 'title', 120),
      category: text(form, 'category', 60),
      is_published: form.get('publish') === 'on',
    })
  } catch (err) {
    return { error: `Could not save the film: ${(err as { message?: string })?.message ?? 'unknown error'}` }
  }
  publishFilmChanges()
  return { ok: true }
}

export async function setFilmPublished(id: string, published: boolean): Promise<void> {
  await (await store()).updateFilm(id, { is_published: published })
  publishFilmChanges()
}

export async function updateFilmDetails(id: string, title: string, category: string): Promise<void> {
  await (await store()).updateFilm(id, { title: title.trim().slice(0, 120), category: category.trim().slice(0, 60) })
  publishFilmChanges()
}

export async function moveFilm(id: string, direction: 'up' | 'down'): Promise<void> {
  const s = await store()
  const films = await s.listFilms()
  const from = films.findIndex((f) => f.id === id)
  const to = direction === 'up' ? from - 1 : from + 1
  if (from < 0 || to < 0 || to >= films.length) return
  ;[films[from], films[to]] = [films[to], films[from]]
  // Write a clean 1…n order for every film whose position changed.
  await Promise.all(
    films.map((f, i) => (f.sort_order === i + 1 ? null : s.updateFilm(f.id, { sort_order: i + 1 }))),
  )
  publishFilmChanges()
}

export async function deleteFilm(id: string): Promise<void> {
  await (await store()).deleteFilm(id)
  publishFilmChanges()
}
