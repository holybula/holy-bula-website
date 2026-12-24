'use client'

import { useEffect } from 'react'

export default function MenuScrollOffset() {
  useEffect(() => {
    const bar = document.getElementById('menu-categories')
    if (!bar) return

    const header = document.querySelector('.site-header')

    const apply = () => {
      const headerHeight = header?.getBoundingClientRect().height ?? 68
      const barHeight = bar.getBoundingClientRect().height
      document.documentElement.style.setProperty('--menu-category-bar-height', `${Math.ceil(barHeight)}px`)
      document.documentElement.style.setProperty(
        '--menu-anchor-offset',
        `${Math.ceil(headerHeight + barHeight + 12)}px`,
      )
    }

    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ''))
      if (!id) return
      document.getElementById(id)?.scrollIntoView()
    }

    apply()
    scrollToHash()
    const observer = new ResizeObserver(apply)
    observer.observe(bar)
    if (header) observer.observe(header)
    window.addEventListener('resize', apply)
    window.addEventListener('hashchange', scrollToHash)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', apply)
      window.removeEventListener('hashchange', scrollToHash)
      document.documentElement.style.removeProperty('--menu-category-bar-height')
      document.documentElement.style.removeProperty('--menu-anchor-offset')
    }
  }, [])

  return null
}
