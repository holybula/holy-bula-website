'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { FORT_LAUDERDALE_SCHEDULE, HAPPY_HOUR, isHappyHourNow } from '@/lib/events'
import { BUSINESS_HOURS_TEXT, FORT_LAUDERDALE, isOpenNow } from '@/lib/locations'
import { HAPPY_HOUR_WINDOWS_TEXT, getTodayScheduleIndex } from '@/lib/venue-today'

interface Today {
  open: boolean
  happy: boolean
  index: number
}

/** "Today at Ascension" status band under the home hero. Only shows data that already lives in lib/. */
export default function TonightStrip() {
  const [today, setToday] = useState<Today | null>(null)

  useEffect(() => {
    const update = () => setToday({ open: isOpenNow(FORT_LAUDERDALE), happy: isHappyHourNow(), index: getTodayScheduleIndex() })
    update()
    const interval = window.setInterval(update, 60_000)
    return () => window.clearInterval(interval)
  }, [])

  const event = today ? FORT_LAUDERDALE_SCHEDULE[today.index] : null

  return (
    <section className="tonight-strip" aria-label="Today at Ascension">
      <div className="container-hb tonight-grid">
        <div className="tonight-cell">
          <p className="tonight-label">
            {today && <span className={`tonight-dot ${today.open ? 'is-open' : ''}`} aria-hidden="true" />}
            {today ? (today.open ? 'Open now' : 'Closed now') : 'Open daily'}
          </p>
          <p className="tonight-value">Daily {BUSINESS_HOURS_TEXT}</p>
        </div>
        <Link href="/events" className="tonight-cell tonight-link">
          <p className="tonight-label">{event ? `Today · ${event.day}` : 'This week'}<span aria-hidden="true" className="link-arrow" /></p>
          <p className="tonight-value">
            {event ? <>{event.name} <span className="tonight-sub">{event.time}</span></> : 'The weekly lineup'}
          </p>
        </Link>
        <Link href="/events#happy-hour" className="tonight-cell tonight-link">
          <p className="tonight-label">{today?.happy ? 'Happy hour · On now' : `Happy hour · All day ${HAPPY_HOUR.allDay}`}<span aria-hidden="true" className="link-arrow" /></p>
          <p className="tonight-value">
            {HAPPY_HOUR_WINDOWS_TEXT}
          </p>
        </Link>
        <a href={FORT_LAUDERDALE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="tonight-cell tonight-link">
          <p className="tonight-label">Find us<span aria-hidden="true" className="link-arrow" /></p>
          <p className="tonight-value">
            {FORT_LAUDERDALE.address.street}, {FORT_LAUDERDALE.address.city}
          </p>
        </a>
      </div>
    </section>
  )
}
