import Image from 'next/image'
import Link from 'next/link'
import { BUSINESS_HOURS_TEXT, FORT_LAUDERDALE } from '@/lib/locations'
import { LOUNGE_PHOTOS } from '@/lib/photos'

export default function HeroSection() {
  return (
    <section className="lounge-hero" aria-labelledby="hero-heading">
      <div className="lounge-hero-stage">
        <div className="lounge-hero-media">
          <div className="lounge-hero-frame">
            <Image
              src={LOUNGE_PHOTOS.liningUpShot.src}
              alt={LOUNGE_PHOTOS.liningUpShot.alt}
              fill
              priority
              sizes="(max-width: 850px) 155vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="lounge-hero-inner">
          <div className="lounge-hero-content">
            <p className="eyebrow lounge-hero-kicker">
              <span className="h-px w-6 bg-hb-gold" aria-hidden="true" />
              South Florida&apos;s hottest non-alcoholic lounge &amp; bar
            </p>
            <h1 id="hero-heading" className="lounge-hero-heading">
              Elevate Your Circle.
            </h1>
            <p className="lounge-hero-description">
              Work and lock in by day. Pool, music and good company by night. The kind of place you can come every single day and never get sick of.
            </p>
            <p className="lounge-hero-visit">
              <strong>{FORT_LAUDERDALE.address.street}</strong>
              <span aria-hidden="true"> · </span>
              <Link href="/locations">Daily {BUSINESS_HOURS_TEXT}</Link>
            </p>
            <div className="lounge-hero-actions">
              <a
                href={FORT_LAUDERDALE.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                Get directions
              </a>
              <Link href="/menu" className="btn-outline">View menu</Link>
            </div>
            <Link href="/events#weekly-schedule" className="lounge-hero-events">
              See this week&apos;s events <span aria-hidden="true" className="link-arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
