import Image from 'next/image'
import { DRINK_COPY } from '@/lib/constants'
import { BUSINESS_HOURS_TEXT } from '@/lib/locations'
import { LOUNGE_PHOTOS } from '@/lib/photos'

const MOODS = [
  { id: 'day', label: 'By day', title: 'Lock in.', body: DRINK_COPY.day, photo: LOUNGE_PHOTOS.lockInDaytime },
  { id: 'night', label: 'By night', title: 'Let go.', body: DRINK_COPY.night, photo: LOUNGE_PHOTOS.afterDark },
] as const

export default function DayToNight() {
  return (
    <section id="day-to-night" className="day-night" aria-labelledby="day-to-night-heading">
      <div className="container-hb day-night-intro rise">
        <p className="eyebrow">01 · Day to night</p>
        <h2 id="day-to-night-heading" className="text-display-lg">
          Come for the day. <em>Stay for the night.</em>
        </h2>
        <p className="day-night-hours">Every day, {BUSINESS_HOURS_TEXT}</p>
      </div>
      <div className="day-night-panels">
        {MOODS.map(({ id, label, title, body, photo }) => (
          <article key={id} className={`day-night-panel day-night-panel--${id}`}>
            <div className="day-night-photo">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 767px) 100vw, 50vw" className="slow-zoom object-cover" />
            </div>
            <div className="day-night-copy">
              <p className="eyebrow">{label}</p>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
