'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { BRAND, FOOTER_LINKS } from '@/lib/constants'
import { HAPPY_HOUR } from '@/lib/events'
import { BUSINESS_HOURS_TEXT, FORT_LAUDERDALE } from '@/lib/locations'
import { ORDER_PATH } from '@/lib/ordering'
import { HAPPY_HOUR_WINDOWS_TEXT } from '@/lib/venue-today'

/** Pages that already carry the full visit block skip the pre-footer band. */
const PAGES_WITH_VISIT_BLOCK = new Set(['/', '/locations', '/menu/print'])

export default function Footer() {
  const pathname = usePathname()
  const [email, setEmail] = useState('')
  const [requested, setRequested] = useState(false)
  const { address, phone, textHref, googleMapsUrl } = FORT_LAUDERDALE

  function requestUpdates(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body = encodeURIComponent('Please send me Ascension event updates and specials at ' + email.trim() + '.')
    window.location.href = 'mailto:' + BRAND.email + '?subject=Ascension%20event%20updates&body=' + body
    setRequested(true)
  }

  return (
    <>
      {!PAGES_WITH_VISIT_BLOCK.has(pathname) && (
        <section className="visit-band" aria-labelledby="visit-band-heading">
          <div className="container-hb visit-band-grid">
            <div>
              <p className="eyebrow">Visit the lounge</p>
              <h2 id="visit-band-heading" className="visit-band-title">
                {address.street}<em>, Fort Lauderdale</em>
              </h2>
              <p className="visit-band-meta">
                Open daily {BUSINESS_HOURS_TEXT} · Happy hour {HAPPY_HOUR_WINDOWS_TEXT}, all day {HAPPY_HOUR.allDay}
              </p>
            </div>
            <div className="visit-band-actions">
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
                Get directions <span aria-hidden="true" className="link-arrow" />
              </a>
              <a href={textHref} className="btn-outline-gold">Text the lounge</a>
              <Link href={ORDER_PATH} className="btn-outline">Order delivery</Link>
            </div>
          </div>
        </section>
      )}

      <footer className="lounge-footer">
        <div className="container-hb">
          <div className="footer-top">
            <Link href="/" className="footer-brand" aria-label="Ascension home">
              <Image src="/ascension-header-lockup.svg" alt="" width={80} height={64} />
              <span className="footer-motto">Elevate your <em>circle.</em></span>
            </Link>
            <p className="footer-tagline">Business by day. Social by night.</p>
          </div>

          <div className="footer-cols">
            <div>
              <h2 className="footer-label">Fort Lauderdale</h2>
              <address className="text-sm not-italic leading-relaxed text-white/75">
                {address.street}<br />{address.city}, {address.state} {address.zip}
              </address>
              <p className="mt-2 text-sm text-white/75">Open daily {BUSINESS_HOURS_TEXT}</p>
              <Link href="/locations" className="footer-link mt-1 text-sm">Hours &amp; directions <span aria-hidden="true" className="link-arrow" /></Link>
            </div>
            <div>
              <h2 className="footer-label">Explore</h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                {FOOTER_LINKS.map(link => (
                  <li key={link.href}><Link href={link.href} className="footer-link">{link.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="footer-label">Get in touch</h2>
              <a href={textHref} className="footer-link block text-sm">Text {phone}</a>
              <a href={'mailto:' + BRAND.email} className="footer-link block break-all text-sm">{BRAND.email}</a>
              <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-link block text-sm">{BRAND.instagram}</a>
            </div>
            <div>
              <h2 className="footer-label">Event updates</h2>
              <form onSubmit={requestUpdates}>
                <label htmlFor="updates-email" className="mb-2 block text-sm text-white/75">Request event updates by email</label>
                <div className="flex flex-wrap gap-2">
                  <input id="updates-email" type="email" autoComplete="email" value={email}
                    onChange={event => { setEmail(event.target.value); setRequested(false) }}
                    placeholder="Email address" required
                    className="min-h-11 min-w-32 flex-1 border border-white/20 bg-hb-black px-3 text-sm text-white placeholder:text-white/55" />
                  <button className="btn-outline-gold" type="submit">Open email</button>
                </div>
                {requested && <p role="status" className="mt-2 text-xs text-hb-gold">Send the draft from your email app to request updates.</p>}
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} {BRAND.nameFull}. An alcohol-free lounge.</p>
            <Link href="/menu/print" className="footer-link text-xs">Printable menu</Link>
          </div>
        </div>
      </footer>
    </>
  )
}
