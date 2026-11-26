'use client'

import { useEffect, useState } from 'react'

interface Props {
  /** Highest number before it starts again from 1. */
  max: number
  /** Milliseconds between numbers. */
  stepMs?: number
  className?: string
}

/**
 * A number that keeps counting up slowly (1, 2, 3 … max) and then starts
 * again from 1, forever. Each new number slides up gently.
 */
export function RunningCounter({ max, stepMs = 700, className = '' }: Props) {
  const [n, setN] = useState(1)

  useEffect(() => {
    const id = window.setInterval(() => setN((v) => (v >= max ? 1 : v + 1)), stepMs)
    return () => window.clearInterval(id)
  }, [max, stepMs])

  return (
    <span className={`relative inline-block tabular-nums ${className}`} aria-hidden="true">
      {/* Invisible widest value keeps the width steady as digits change. */}
      <span className="invisible">{'8'.repeat(String(max).length)}</span>
      <span key={n} className="counter-tick absolute inset-0">
        {n}
      </span>
    </span>
  )
}
