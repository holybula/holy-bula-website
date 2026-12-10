import Image from 'next/image'
import Link from 'next/link'
import { FORT_LAUDERDALE } from '@/lib/locations'
import { ORDER_PATH } from '@/lib/ordering'

export default function HeroSection() {
  return (
    <section className="lounge-hero" aria-labelledby="hero-heading">
      <div className="lounge-hero-media">
        <Image
          src="/images/interior/pic_6.PNG"
          alt="Guests gathered at the Ascension bar under violet lights"
          fill
          priority
          sizes="(max-width: 899px) 100vw, 58vw"
          className="object-cover"
        />
      </div>
      <div className="container-hb lounge-hero-inner">
        <div className="lounge-hero-content">
          <p className="eyebrow lounge-hero-kicker">
            <span aria-hidden="true" />
            Alcohol-free kava bar · Fort Lauderdale
          </p>
          <h1 id="hero-heading" className="lounge-hero-heading">
            Elevate{' '}<br />your <em>circle.</em>
          </h1>
          <p className="lounge-hero-description">
            Business by day. Social by night. The right company brings out the best in us &mdash; come to connect, make something happen, or just hang out with friends.
          </p>
          <div className="lounge-hero-actions">
            <a href={FORT_LAUDERDALE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
              Get directions <span aria-hidden="true" className="link-arrow" />
            </a>
            <Link href="/menu" className="btn-outline">View the menu</Link>
            <Link href={ORDER_PATH} className="lounge-hero-textlink">Order delivery <span aria-hidden="true" className="link-arrow" /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
