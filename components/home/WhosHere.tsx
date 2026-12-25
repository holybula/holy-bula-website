import Image from 'next/image'
import Link from 'next/link'
import { LOUNGE_PHOTOS } from '@/lib/photos'

export default function WhosHere() {
  return (
    <section
      id="whos-here"
      className="border-t border-[#d6ac76]/20 bg-[#121212]"
      aria-labelledby="whos-here-heading"
    >
      <div className="container-hb grid items-center gap-7 md:grid-cols-[0.85fr_1fr] md:gap-14">
        <div className="relative aspect-[5/4] overflow-hidden border border-[#d6ac76]/25">
          <Image
            src={LOUNGE_PHOTOS.guestsAtBar.src}
            alt={LOUNGE_PHOTOS.guestsAtBar.alt}
            fill
            sizes="(min-width: 1328px) 540px, (min-width: 768px) 42vw, 90vw"
            className="object-cover object-[50%_28%]"
          />
        </div>
        <div>
          <h2 id="whos-here-heading" className="text-[clamp(1.8rem,4vw,2.6rem)] font-normal">
            The Circle.
          </h2>
          <div className="mt-5 max-w-2xl text-sm leading-relaxed text-[#e1d6ca] sm:text-base">
            <p>Come in alone and you won&apos;t stay that way. People here trade advice, teach each other, talk, chill, play pool and get competitive. Regulars turn into friends, and friends push each other to grow.</p>
            <p className="mt-3 font-medium text-hb-off-white">The goal is simple: you leave better than you came in.</p>
            <Link href="/about#mission" className="mt-2 inline-flex min-h-11 items-center text-hb-gold underline underline-offset-4">What we&apos;re about</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
