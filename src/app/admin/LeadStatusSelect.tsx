'use client'

import { useState, useTransition } from 'react'
import { setLeadStatus } from './actions'

interface Props {
  id: string
  status: string
  options: { value: string; label: string }[]
}

export function LeadStatusSelect({ id, status, options }: Props) {
  const [value, setValue] = useState(status)
  const [pending, start] = useTransition()
  const [failed, setFailed] = useState(false)
  return (
    <label className="flex items-center gap-2 text-[13px]">
      <span className="text-espresso/70">Status</span>
      <select
        className="field min-h-9 w-auto py-1 text-[13px]"
        value={value}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value
          const before = value
          setValue(next)
          setFailed(false)
          start(async () => {
            try {
              await setLeadStatus(id, next)
            } catch {
              setValue(before)
              setFailed(true)
            }
          })
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {failed && <span role="alert" className="text-xs font-medium">Not saved</span>}
    </label>
  )
}
