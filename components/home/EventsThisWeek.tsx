'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BRAND } from '@/lib/constants'
import { FORT_LAUDERDALE_SCHEDULE, getScheduleDay } from '@/lib/events'

interface EventsThisWeekProps {
  pageMode?: boolean
}

export default function EventsThisWeek({ pageMode = false }: EventsThisWeekProps) {
  const [today, setToday] = useState<number | null>(null)

  useEffect(() => {
    const updateToday = () => setToday(getScheduleDay())
    updateToday()
    const interval = window.setInterval(updateToday, 60_000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      id={pageMode ? 'weekly-schedule' : 'events'}
      aria-labelledby="weekly-schedule-heading"
      className={pageMode ? 'scroll-mt-28' : 'lounge-week'}
    >
      <div className="container-hb">
        <div className={pageMode ? '' : 'grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-16'}>
          {pageMode ? (
            <h2 id="weekly-schedule-heading" className="sr-only">Weekly schedule</h2>
          ) : (
            <div className="lg:pt-3">
              <p className="eyebrow">03 · The programme</p>
              <h2 id="weekly-schedule-heading" className="text-display-lg font-normal">
                The weekly <em>lineup.</em>
              </h2>
              <Link href="/events" className="btn-outline-gold mt-6">
                Explore events <span aria-hidden="true" className="link-arrow" />
              </Link>
            </div>
          )}

          <div>
            <ul className="event-lines border-t border-hb-gold-border">
              {FORT_LAUDERDALE_SCHEDULE.map(event => {
                const isToday = event.weekday === today

                return (
                  <li
                    key={event.day}
                    aria-current={isToday ? 'date' : undefined}
                    className="event-line"
                  >
                    <p className="event-day">
                      {event.day}
                      {isToday && <span className="event-tonight">Tonight</span>}
                    </p>
                    <p className="event-name">{event.name}</p>
                    {event.detail && (
                      <p className="event-detail">{event.detail}</p>
                    )}
                  </li>
                )
              })}
            </ul>

            <p className="mt-5 text-sm leading-relaxed text-white/70">
              Follow{' '}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-hb-gold underline underline-offset-4 hover:text-hb-gold-2"
              >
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
