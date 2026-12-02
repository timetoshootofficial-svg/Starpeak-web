'use client'

import { useActionState, useEffect, useRef } from 'react'
import { addFilm, type FormState } from './actions'

export function AddFilmForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(addFilm, {})
  const form = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (state.ok) form.current?.reset()
  }, [state])
  return (
    <form ref={form} action={action} className="flex flex-col gap-4 rounded-2xl border border-espresso/15 p-6">
      <h2 className="font-display text-xl font-semibold tracking-[-0.02em]">Add a film</h2>
      <div className="flex flex-col gap-2">
        <label htmlFor="film-url" className="text-[13px] font-medium">Vimeo or YouTube link</label>
        <input id="film-url" name="videoUrl" type="url" required placeholder="https://vimeo.com/…" className="field" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="film-title" className="text-[13px] font-medium">Title (optional)</label>
          <input id="film-title" name="title" maxLength={120} className="field" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="film-category" className="text-[13px] font-medium">Category (optional)</label>
          <input id="film-category" name="category" maxLength={60} placeholder="e.g. Restaurant" className="field" />
        </div>
      </div>
      <label className="flex items-center gap-2.5 text-sm">
        <input type="checkbox" name="publish" defaultChecked className="h-4 w-4 accent-espresso" />
        Publish now (show it on the live site)
      </label>
      {state.error && <p role="alert" className="rounded-[10px] bg-espresso/5 p-3 text-sm font-medium">{state.error}</p>}
      {state.ok && <p role="status" className="text-sm font-medium">Film added.</p>}
      <div>
        <button type="submit" className="btn-dark min-h-12 px-7" disabled={pending}>
          {pending ? 'Saving…' : 'Add film'}
        </button>
      </div>
    </form>
  )
}
