import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import AboutContent from '@/components/about/AboutContent'
import { LOUNGE_PHOTOS } from '@/lib/photos'

export const metadata: Metadata = {
  title: 'About',
  description: 'Get to know Ascension, a South Florida alcohol-free lounge. Learn how we serve kava and kratom, then visit our Fort Lauderdale spot for a drink, a work session, or a night out.',
  alternates: { canonical: 'https://www.ascensionlounge.com/about' },
}

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className="venue-inner venue-inner--about">
      <section
        className="venue-masthead border-b border-hb-gold/20 bg-hb-black-2 pb-12 pt-28 md:pb-16 md:pt-36"
        aria-labelledby="about-page-heading"
      >
        <div className="container-hb grid items-center gap-9 md:grid-cols-[1.15fr_0.85fr] md:gap-14">
          <div>
            <p className="eyebrow">About Ascension</p>
            <h1 id="about-page-heading" className="font-normal leading-[1.02] text-display-lg">
              Business by day. <span className="block text-hb-gold">Social by night.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-hb-off-white/80 md:text-lg">
              Elevate your circle means finding people who bring out the best in you, and doing the same for them. Ascension is South Florida’s alcohol-free place to connect, build something, or just unwind with friends.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#mission" className="btn-gold">Our Mission</Link>
              <Link href="/locations" className="btn-outline">Plan your visit</Link>
            </div>
          </div>
          <div className="venue-masthead-photo relative aspect-[5/4] overflow-hidden border border-hb-gold/25 bg-hb-black md:aspect-square lg:aspect-[6/5]">
            <Image
              src={LOUNGE_PHOTOS.liningUpShot.src}
              alt={LOUNGE_PHOTOS.liningUpShot.alt}
              fill
              priority
              sizes="(min-width: 1280px) 490px, (min-width: 768px) 42vw, 90vw"
              className="object-cover object-[85%_57%]"
            />
          </div>
        </div>
      </section>

      <AboutContent />
    </main>
  )
}
