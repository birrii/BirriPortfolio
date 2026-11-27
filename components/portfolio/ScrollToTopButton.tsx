'use client'

import type { MouseEvent } from 'react'

export default function ScrollToTopButton() {
  function scrollToTop(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    event.preventDefault()
    document.getElementById('home-link')?.focus({ preventScroll: true })

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' })
  }

  return (
    <a className="back-to-top" href="#top" onClick={scrollToTop} aria-label="Back to top">
      <svg width="20" height="20" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
        <path d="M7 2h2v2h2v2h2v2h-3v6H6V8H3V6h2V4h2z" fill="currentColor" />
      </svg>
    </a>
  )
}
