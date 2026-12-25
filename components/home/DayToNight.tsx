import { BUSINESS_HOURS_TEXT } from '@/lib/locations'

const MOODS = [
  {
    id: 'day',
    label: 'By day',
    title: 'Lock in.',
    body: 'Trade the coffee shop for a seat you’ll want to keep. Open the laptop, get a drink and get it done, next to people building something of their own.',
  },
  {
    id: 'night',
    label: 'By night',
    title: 'Let go.',
    body: 'Laptops close, the music comes up and the pool tables fill. Rack a game, meet someone new and stay late. No alcohol, no hangover.',
  },
] as const

export default function DayToNight() {
  return (
    <section id="day-to-night" className="section-padding-sm" aria-labelledby="day-to-night-heading">
      <div className="container-hb grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-16">
        <div>
          <p className="eyebrow">Every day, {BUSINESS_HOURS_TEXT}</p>
          <h2 id="day-to-night-heading" className="text-display-md">Come for the day. Stay for the night.</h2>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 sm:gap-10">
          {MOODS.map(({ id, label, title, body }) => (
            <div key={id} className="border-t border-hb-gold/40 pt-5">
              <p className="text-sm text-hb-gold">{label}</p>
              <h3 className="mt-1 text-3xl">{title}</h3>
              <p className="mt-3 text-base leading-relaxed text-[#e1d6ca]">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
