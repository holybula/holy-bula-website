import Image from 'next/image'
import Link from 'next/link'
import { LOUNGE_PHOTOS } from '@/lib/photos'

export default function WhosHere() {
  return (
    <section id="whos-here" className="circle-band" aria-labelledby="whos-here-heading">
      <div className="circle-photo">
        <Image
          src={LOUNGE_PHOTOS.guestsAtBar.src}
          alt={LOUNGE_PHOTOS.guestsAtBar.alt}
          fill
          sizes="(min-width: 768px) 55vw, 100vw"
          className="slow-zoom object-cover"
        />
      </div>
      <div className="container-hb circle-inner">
        <div className="circle-copy rise">
          <p className="eyebrow">04 · Your people</p>
          <h2 id="whos-here-heading">The <em>Circle.</em></h2>
          <p className="circle-lead">Come together and better yourselves.</p>
          <p>
            People here trade advice, teach each other, talk, chill, play pool and get competitive. It&apos;s the kind of place you can come every single day and never get sick of. Regulars turn into friends, and friends push each other to grow.
          </p>
          <p className="circle-goal">The goal is simple: you leave better than you came in.</p>
          <Link href="/about#mission" className="gold-link">What we&apos;re about</Link>
        </div>
      </div>
    </section>
  )
}
