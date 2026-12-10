'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BRAND } from '@/lib/constants'
import { FORT_LAUDERDALE_SCHEDULE } from '@/lib/events'
import { getTodayScheduleIndex } from '@/lib/venue-today'

interface EventsThisWeekProps {
  pageMode?: boolean
}

export default function EventsThisWeek({ pageMode = false }: EventsThisWeekProps) {
  const [today, setToday] = useState<number | null>(null)

  useEffect(() => {
    const updateToday = () => setToday(getTodayScheduleIndex())
    updateToday()
    const interval = window.setInterval(updateToday, 60_000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      id={pageMode ? 'weekly-schedule' : 'events'}
      aria-labelledby="weekly-schedule-heading"
      className={pageMode ? 'lineup lineup--page scroll-mt-28' : 'lineup lineup--home'}
    >
      <div className="container-hb">
        <div className={pageMode ? '' : 'lineup-layout'}>
          {pageMode ? (
            <h2 id="weekly-schedule-heading" className="sr-only">Weekly schedule</h2>
          ) : (
            <div className="lineup-intro">
              <p className="eyebrow">Every week in Fort Lauderdale</p>
              <h2 id="weekly-schedule-heading" className="lineup-title">
                The weekly <em>lineup.</em>
              </h2>
              <p className="lineup-copy">Pool, tournaments, game day and happy hours: something on every day of the week.</p>
              <Link href="/events" className="btn-outline-gold mt-7">
                All events &amp; happy hour <span aria-hidden="true" className="link-arrow" />
              </Link>
            </div>
          )}

          <div>
            <ol className="event-lines">
              {FORT_LAUDERDALE_SCHEDULE.map((event, index) => {
                const isToday = index === today

                return (
                  <li key={event.day} aria-current={isToday ? 'date' : undefined} className="event-line">
                    <span className="event-day">
                      {event.day}
                      {isToday && <span className="event-today">Today</span>}
                    </span>
                    <p className="event-name">{event.name}</p>
                    <p className="event-time">{event.time}</p>
                  </li>
                )
              })}
            </ol>

            <p className="lineup-note">
              Follow{' '}
              <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer">
                {BRAND.instagram}
              </a>{' '}
              for schedule updates.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
