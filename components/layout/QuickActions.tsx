'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FORT_LAUDERDALE } from '@/lib/locations'
import { ORDER_PATH } from '@/lib/ordering'

/** Phones only: the four things guests come for, always within reach of a thumb. */
export default function QuickActions() {
  const pathname = usePathname()
  if (pathname === '/menu/print') return null
  const current = (href: string) => (pathname === href ? 'page' : undefined)

  return (
    <nav className="quick-actions" aria-label="Quick actions">
      <Link href="/menu" aria-current={current('/menu')}>Menu</Link>
      <a href={FORT_LAUDERDALE.googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer">Directions</a>
      <a href={FORT_LAUDERDALE.textHref}>Text</a>
      <Link href={ORDER_PATH} aria-current={current(ORDER_PATH)} className="quick-actions-order">Order</Link>
    </nav>
  )
}
