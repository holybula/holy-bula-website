import Image from 'next/image'
import Link from 'next/link'
import { BUSINESS_HOURS_TEXT, FORT_LAUDERDALE } from '@/lib/locations'
import { ORDER_PATH } from '@/lib/ordering'
import { LOUNGE_PHOTOS } from '@/lib/photos'

export default function ClosingVisit() {
  return (
    <section className="lounge-closing" aria-labelledby="closing-heading">
      <Image src={LOUNGE_PHOTOS.stretchingForShot.src} alt="" fill sizes="100vw" className="object-cover" />
      <div className="lounge-closing-copy container-hb">
        <h2 id="closing-heading" className="text-display-lg">See you at the Lounge.</h2>
        <p className="mt-4 text-base">
          <strong>{FORT_LAUDERDALE.address.full}</strong>
          <br />
          Daily {BUSINESS_HOURS_TEXT}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={FORT_LAUDERDALE.googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
            Get directions
          </a>
          <Link href={ORDER_PATH} className="btn-outline">Order delivery</Link>
        </div>
      </div>
    </section>
  )
}
