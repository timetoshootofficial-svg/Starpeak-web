'use client'

import { useActionState } from 'react'
import { login, type FormState } from './actions'

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(login, {})
  return (
    <form action={action} className="mx-auto flex w-full max-w-[380px] flex-col gap-5 rounded-2xl border border-espresso/15 p-8">
      <div className="flex flex-col gap-2">
        <p className="eyebrow text-espresso/70">Admin</p>
        <h1 className="font-display text-3xl font-semibold tracking-[-0.03em]">Sign in</h1>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="admin-password" className="text-[13px] font-medium">Password</label>
        <input id="admin-password" name="password" type="password" autoComplete="current-password" required className="field" />
      </div>
      {state.error && <p role="alert" className="rounded-[10px] bg-espresso/5 p-3 text-sm font-medium">{state.error}</p>}
      <button type="submit" className="btn-dark min-h-12" disabled={pending}>
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  )
}
