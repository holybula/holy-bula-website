import Image from 'next/image'
import Link from 'next/link'
import { LOUNGE_PHOTOS } from '@/lib/photos'

export default function NightBand() {
  return (
    <section className="lounge-night" aria-labelledby="night-heading">
      <Image
        src={LOUNGE_PHOTOS.afterDark.src}
        alt={LOUNGE_PHOTOS.afterDark.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="lounge-night-copy container-hb">
        <p className="eyebrow">A night at the Lounge</p>
        <h2 id="night-heading" className="text-display-lg">Social by night.</h2>
        <Link href="/events" className="btn-outline mt-5">Explore weekly events</Link>
      </div>
    </section>
  )
}
