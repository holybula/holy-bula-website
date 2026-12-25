import Link from 'next/link'
import LoungeReel from '@/components/home/LoungeReel'
import { BRAND } from '@/lib/constants'
import { LOUNGE_REELS } from '@/lib/photos'

export default function TheSpace() {
  return (
    <section id="the-space" className="border-y border-white/10 bg-hb-black-2 section-padding" aria-labelledby="space-heading">
      <div className="lounge-reels container-hb">
        <div className="lounge-reels-copy">
          <p className="eyebrow">06 · Inside Ascension</p>
          <h2 id="space-heading" className="text-display-lg">The <em>Lounge.</em></h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/about" className="btn-outline">About Ascension</Link>
            <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
              More on Instagram <span aria-hidden="true" className="link-arrow" />
            </a>
          </div>
        </div>
        {LOUNGE_REELS.map(reel => <LoungeReel key={reel.src} {...reel} />)}
      </div>
    </section>
  )
}
