'use client'

import { useEffect } from 'react'

/**
 * Makes every link to a section on the current page (e.g. "/#contact") scroll
 * there reliably, even when the address bar already ends in that same #hash,
 * where browsers and the Next.js router would otherwise do nothing.
 */
export function HashScroll() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!link || (link.target && link.target !== '_self')) return

      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)))
      if (!target) return

      e.preventDefault()
      // Keep the address bar in step (this also updates ?package= for the form).
      if (url.href !== window.location.href) window.history.pushState(null, '', url.href)
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      // Wait a frame so a closing mobile menu doesn't block the scroll.
      requestAnimationFrame(() => target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' }))
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
