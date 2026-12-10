import type { Metadata } from 'next'
import Link from 'next/link'
import LocationHours from '@/components/home/LocationHours'
import { BRAND } from '@/lib/constants'
import { FORT_LAUDERDALE_SCHEDULE, HAPPY_HOUR } from '@/lib/events'
import { DELIVERY_DISCLAIMER, DELIVERY_LINKS, ORDER_PATH } from '@/lib/ordering'
import { HAPPY_HOUR_WINDOWS_TEXT } from '@/lib/venue-today'

export const metadata: Metadata = {
  title: 'Visit Ascension',
  description: 'Plan a visit to Ascension Lounge at 825 N Federal Hwy in Fort Lauderdale. Find business hours, directions and happy hour.',
  alternates: { canonical: '/locations' },
}

export default function LocationsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="venue-inner venue-inner--locations">
      <LocationHours pageMode />

      <section className="visit-extras" aria-labelledby="good-to-know-heading">
        <div className="container-hb section-padding-sm">
          <h2 id="good-to-know-heading" className="visit-extras-title">Good to know</h2>
          <div className="visit-extras-grid">
            <div className="visit-extra">
              <h3 className="visit-extra-label">Happy hour</h3>
              <p className="visit-extra-lead">Every day {HAPPY_HOUR_WINDOWS_TEXT}. All day {HAPPY_HOUR.allDay}.</p>
              <dl className="visit-extra-list">
                {HAPPY_HOUR.offers.map(offer => (
                  <div key={offer.name}><dt>{offer.name}</dt><dd>{offer.price}</dd></div>
                ))}
              </dl>
            </div>
            <div className="visit-extra">
              <h3 className="visit-extra-label">This week</h3>
              <dl className="visit-extra-list">
                {FORT_LAUDERDALE_SCHEDULE.map(event => (
                  <div key={event.day}><dt>{event.day}</dt><dd>{event.name}</dd></div>
                ))}
              </dl>
              <Link href="/events" className="visit-textlink">Full schedule <span aria-hidden="true" className="link-arrow" /></Link>
            </div>
            <div className="visit-extra">
              <h3 className="visit-extra-label">Can&apos;t make it in?</h3>
              <p className="visit-extra-lead">Order delivery from the lounge.</p>
              <ul className="visit-extra-links">
                {Object.values(DELIVERY_LINKS).map(({ name, href }) => (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Order on ${name} (opens in a new tab)`}>
                      {name} <span aria-hidden="true" className="link-arrow" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="visit-extra-fine">{DELIVERY_DISCLAIMER}</p>
              <Link href={ORDER_PATH} className="visit-textlink">Order page <span aria-hidden="true" className="link-arrow" /></Link>
            </div>
          </div>
          <p className="visit-extras-note">
            Questions before you visit? See the <Link href="/faq">FAQs</Link> or follow{' '}
            <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer">{BRAND.instagram}</a> for updates.
          </p>
        </div>
      </section>
    </main>
  )
}
