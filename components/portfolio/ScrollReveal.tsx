'use client'

import { useEffect } from 'react'

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      return
    }

    const sections = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.remove('will-reveal')
        observer.unobserve(entry.target)
      }
    })

    for (const section of sections) {
      if (section.getBoundingClientRect().top < window.innerHeight) continue
      section.classList.add('will-reveal')
      observer.observe(section)
    }

    return () => {
      observer.disconnect()
      for (const section of sections) section.classList.remove('will-reveal')
    }
  }, [])

  return null
}
