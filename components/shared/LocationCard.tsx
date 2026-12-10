'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BRAND } from '@/lib/constants'
import { HAPPY_HOUR } from '@/lib/events'
import { BUSINESS_HOURS_TEXT, isOpenNow, type Location } from '@/lib/locations'
import { ORDER_PATH } from '@/lib/ordering'
import { HAPPY_HOUR_WINDOWS_TEXT } from '@/lib/venue-today'

export default function LocationCard({
  location,
  heading: Heading = 'h3',
}: {
  location: Location
  heading?: 'h2' | 'h3'
}) {
  const [open, setOpen] = useState<boolean | null>(null)

  useEffect(() => {
    const update = () => setOpen(isOpenNow(location))
    update()
    const interval = window.setInterval(update, 60_000)
    return () => window.clearInterval(interval)
  }, [location])

  return (
    <div className="visit-card">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <Heading className="visit-card-title">{location.name}</Heading>
        {open !== null && (
          <p className="visit-status">
            <span className={`tonight-dot ${open ? 'is-open' : ''}`} aria-hidden="true" />
            {open ? 'Open now' : 'Closed now'}
          </p>
        )}
      </div>
      <address className="visit-address">
        {location.address.street}<br />
        {location.address.city}, {location.address.state} {location.address.zip}
      </address>

      <dl className="visit-table">
        <div>
          <dt>Hours</dt>
          <dd>Daily · {BUSINESS_HOURS_TEXT}</dd>
        </div>
        <div>
          <dt>Happy hour</dt>
          <dd>
            Every day · {HAPPY_HOUR_WINDOWS_TEXT}
            <span className="block">All day {HAPPY_HOUR.allDay}</span>
          </dd>
        </div>
        <div>
          <dt>Text</dt>
          <dd><a href={location.textHref} aria-label={`Text Ascension Lounge at ${location.phone}`}>{location.phone}</a></dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd><a href={'mailto:' + BRAND.email} className="break-all">{BRAND.email}</a></dd>
        </div>
      </dl>

      <div className="flex flex-wrap items-center gap-3">
        <a href={location.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
          Get directions <span aria-hidden="true" className="link-arrow" />
        </a>
        <a href={location.textHref} className="btn-outline-gold">Text the lounge</a>
        <Link href={ORDER_PATH} className="btn-outline">Order delivery</Link>
      </div>
      <Link href="/events#happy-hour" className="visit-textlink">
        Happy hour offers &amp; weekly events <span aria-hidden="true" className="link-arrow" />
      </Link>
    </div>
  )
}
