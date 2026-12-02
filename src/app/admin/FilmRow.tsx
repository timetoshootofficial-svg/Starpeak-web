'use client'

import { useState, useTransition } from 'react'
import { deleteFilm, moveFilm, setFilmPublished, updateFilmDetails } from './actions'

interface Props {
  film: { id: string; title: string; category: string; video_url: string; is_published: boolean }
  poster?: string
  position: number
  isFirst: boolean
  isLast: boolean
}

export function FilmRow({ film, poster, position, isFirst, isLast }: Props) {
  const [pending, start] = useTransition()
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(film.title)
  const [category, setCategory] = useState(film.category)

  const run = (fn: () => Promise<void>) => {
    setError('')
    start(async () => {
      try {
        await fn()
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      }
    })
  }

  return (
    <li className={`flex flex-col gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center ${film.is_published ? 'border-espresso/20' : 'border-dashed border-espresso/25 opacity-75'} ${pending ? 'opacity-60' : ''}`}>
      <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-espresso sm:w-44">
        {poster ? <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" /> : null}
        <span className="absolute left-2 top-2 rounded-full bg-cream px-2 py-0.5 text-[11px] font-semibold tabular-nums">{position}</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {editing ? (
          <div className="grid gap-2 sm:grid-cols-2">
            <input aria-label="Title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} className="field min-h-10" />
            <input aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)} maxLength={60} className="field min-h-10" />
          </div>
        ) : (
          <>
            <p className="truncate font-medium">{film.title || 'Untitled film'}</p>
            {film.category && <p className="text-sm text-espresso/70">{film.category}</p>}
          </>
        )}
        <a href={film.video_url} target="_blank" rel="noopener noreferrer" className="truncate text-xs text-espresso/70 underline-offset-2 hover:underline">
          {film.video_url}
        </a>
        {error && <p role="alert" className="text-xs font-medium">{error}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          role="switch"
          aria-checked={film.is_published}
          disabled={pending}
          onClick={() => run(() => setFilmPublished(film.id, !film.is_published))}
          className="flex min-h-10 items-center gap-2 rounded-full border border-espresso/20 px-3 text-sm"
        >
          <span className={`relative h-5 w-9 rounded-full transition-colors ${film.is_published ? 'bg-espresso' : 'bg-espresso/20'}`}>
            <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-cream transition-all ${film.is_published ? 'left-[18px]' : 'left-0.5'}`} />
          </span>
          {film.is_published ? 'Live' : 'Off'}
        </button>
        <button type="button" aria-label="Move up" disabled={pending || isFirst} onClick={() => run(() => moveFilm(film.id, 'up'))} className="min-h-10 min-w-10 rounded-full border border-espresso/20 disabled:opacity-30">↑</button>
        <button type="button" aria-label="Move down" disabled={pending || isLast} onClick={() => run(() => moveFilm(film.id, 'down'))} className="min-h-10 min-w-10 rounded-full border border-espresso/20 disabled:opacity-30">↓</button>
        {editing ? (
          <>
            <button type="button" disabled={pending} onClick={() => run(async () => { await updateFilmDetails(film.id, title, category); setEditing(false) })} className="min-h-10 rounded-full bg-espresso px-4 text-sm text-cream">Save</button>
            <button type="button" disabled={pending} onClick={() => { setTitle(film.title); setCategory(film.category); setEditing(false) }} className="min-h-10 rounded-full border border-espresso/20 px-4 text-sm">Cancel</button>
          </>
        ) : (
          <button type="button" disabled={pending} onClick={() => setEditing(true)} className="min-h-10 rounded-full border border-espresso/20 px-4 text-sm">Edit</button>
        )}
        <button
          type="button"
          disabled={pending}
          onClick={() => {
            if (window.confirm(`Delete "${film.title || 'this film'}"? This can't be undone.`)) run(() => deleteFilm(film.id))
          }}
          className="min-h-10 rounded-full border border-espresso/20 px-4 text-sm"
        >
          Delete
        </button>
      </div>
    </li>
  )
}
