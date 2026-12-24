import Image from 'next/image'
import Link from 'next/link'
import { BRAND } from '@/lib/constants'
import { LOUNGE_PHOTOS } from '@/lib/photos'

const PHOTOS = [
  { ...LOUNGE_PHOTOS.stretchingForShot, position: 'object-[62%_30%]' },
  { ...LOUNGE_PHOTOS.aimingAtCueBall, position: 'object-[60%_40%]' },
  { ...LOUNGE_PHOTOS.afterDark, position: 'object-[50%_62%]' },
  { ...LOUNGE_PHOTOS.tableFromAbove, position: 'object-[50%_45%]' },
  { ...LOUNGE_PHOTOS.liningUpShot, position: 'object-[88%_58%]' },
  { ...LOUNGE_PHOTOS.guestsAtBar, position: 'object-[50%_28%]' },
] as const

export default function TheSpace() {
  return (
    <section id="the-space" className="border-y border-white/10 bg-hb-black-2 section-padding" aria-labelledby="space-heading">
      <div className="container-hb">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-11">
          <div>
            <p className="eyebrow">Inside Ascension</p>
            <h2 id="space-heading" className="text-display-lg">The Lounge.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/about" className="btn-outline">About Ascension</Link>
            <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
              More on Instagram <span aria-hidden="true" className="link-arrow" />
            </a>
          </div>
        </div>
        <div className="lounge-photo-grid">
          {PHOTOS.map(({ src, alt, width, height, position }) => (
            <figure key={src} className="group lounge-photo">
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                className={'object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.025] ' + position}
                sizes="(min-width: 1328px) 400px, (min-width: 801px) 31vw, 45vw"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
