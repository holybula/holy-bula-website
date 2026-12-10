import Image from 'next/image'
import Link from 'next/link'
import { BRAND } from '@/lib/constants'

const PHOTOS = [
  {
    src: '/images/lounge/pool-night.jpg',
    alt: 'A pool player lining up a shot at Ascension',
    caption: 'Pool nights',
    width: 360,
    height: 640,
    position: 'object-[50%_62%]',
    unoptimized: true,
  },
  {
    src: '/images/lounge/tea-pour.jpg',
    alt: 'Tea being poured into a cup at the Ascension bar',
    caption: 'At the bar',
    width: 360,
    height: 640,
    position: 'object-[58%_53%]',
    unoptimized: true,
  },
  {
    src: '/images/interior/holybula-art-1.PNG',
    alt: 'Amber-lit artwork above a row of lounge chairs',
    caption: 'The room',
    width: 618,
    height: 936,
    position: 'object-[50%_68%]',
    unoptimized: false,
  },
  {
    src: '/images/lounge/drink-pour.jpg',
    alt: 'A bright blue drink being poured over ice at Ascension',
    caption: 'Made to order',
    width: 360,
    height: 640,
    position: 'object-[50%_45%]',
    unoptimized: true,
  },
] as const

export default function TheSpace() {
  return (
    <section id="the-space" className="space section-padding" aria-labelledby="space-heading">
      <div className="container-hb">
        <div className="space-head">
          <div>
            <p className="eyebrow">Inside Ascension</p>
            <h2 id="space-heading" className="space-title">The <em>lounge.</em></h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/about" className="btn-outline">About Ascension</Link>
            <a href={BRAND.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
              {BRAND.instagram} <span aria-hidden="true" className="link-arrow" />
            </a>
          </div>
        </div>
        <div className="lounge-photo-grid">
          {PHOTOS.map(({ src, alt, caption, width, height, position, unoptimized }) => (
            <figure key={src} className="group lounge-photo">
              <div className="lounge-photo-frame">
                <Image
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  unoptimized={unoptimized}
                  className={'object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.025] ' + position}
                  sizes="(min-width: 1280px) 310px, (min-width: 801px) 24vw, 46vw"
                />
              </div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
