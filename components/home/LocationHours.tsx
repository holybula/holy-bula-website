import Image from 'next/image'
import { FORT_LAUDERDALE } from '@/lib/locations'
import LocationCard from '@/components/shared/LocationCard'

interface LocationHoursProps {
  pageMode?: boolean
}

export default function LocationHours({ pageMode = false }: LocationHoursProps) {
  const Heading = pageMode ? 'h1' : 'h2'

  return (
    <section
      id={pageMode ? undefined : 'locations'}
      className={`visit ${pageMode ? 'visit--page' : 'visit--home'}`}
      aria-labelledby="locations-heading"
    >
      <div className="container-hb section-padding">
        <div className="visit-head">
          <p className="eyebrow">Plan your visit</p>
          <Heading id="locations-heading" className="visit-title">
            Visit <em>Ascension.</em>
          </Heading>
        </div>
        <div className="visit-grid">
          <div className="visit-photo">
            <Image
              src="/images/interior/holybula-art-4.PNG"
              alt="A pool table and framed artwork inside Ascension"
              fill
              sizes="(max-width: 767px) 90vw, 45vw"
              className="object-cover object-[50%_62%]"
              priority={pageMode}
            />
          </div>
          <LocationCard location={FORT_LAUDERDALE} heading={pageMode ? 'h2' : 'h3'} />
        </div>
      </div>
    </section>
  )
}
