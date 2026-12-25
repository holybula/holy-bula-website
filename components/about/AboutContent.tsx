import Link from 'next/link'
import { EFFECTS_COPY } from '@/lib/constants'
import { FORT_LAUDERDALE } from '@/lib/locations'

export default function AboutContent() {
  return (
    <>
      <section
        id="about-us"
        aria-labelledby="mission"
        className="venue-mission container-hb section-padding grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20"
      >
        <div>
          <h2 id="mission" className="scroll-mt-28 text-display-md font-normal">Our Mission</h2>
        </div>
        <div className="venue-mission-copy grid max-w-3xl gap-5 text-base leading-relaxed text-hb-off-white/80 md:text-lg">
          <p>
            Our mission is to curate and fuel a culture of like minded individuals via specialty drinks, a comforting ambiance, and most importantly, the right people.
          </p>
          <p id="why-visit">
            Business by day. Social by night. Settle in and get some work done, make a new connection, or come after dark and relax with friends.
          </p>
          <p id="who-you-meet">
            First time in or already a regular, there&apos;s room for you. The drinks bring us to the table. What we do for each other is what makes it a circle.
          </p>
          <Link
            href="/events"
            className="w-fit text-hb-gold underline underline-offset-4 hover:text-hb-off-white"
          >
            Explore weekly events <span aria-hidden="true" className="link-arrow" />
          </Link>
        </div>
      </section>

      <section className="border-y border-hb-gold/20 bg-hb-black-2" aria-labelledby="kava-kratom-heading">
        <div className="container-hb section-padding">
          <h2 id="kava-kratom-heading" className="text-display-md font-normal">Kava and kratom</h2>
          <dl className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
            <div id="kava" className="border-t border-hb-gold/40 pt-5">
              <dt className="text-lg font-semibold text-hb-gold">Kava</dt>
              <dd className="mt-2 max-w-md text-base leading-relaxed text-hb-off-white/80">
                The traditional South Pacific drink is made from the root of the kava plant. At Ascension, we serve it by the shell.
              </dd>
            </div>
            <div id="kratom" className="border-t border-hb-gold/40 pt-5">
              <dt className="text-lg font-semibold text-hb-gold">Kratom</dt>
              <dd className="mt-2 max-w-md text-base leading-relaxed text-hb-off-white/80">
                Kratom comes from the leaves of a Southeast Asian tree. At the bar, you&apos;ll find kratom teas alongside coffee, sodas, and other alcohol-free drinks.
              </dd>
            </div>
          </dl>

          <div id="effects" className="mt-12 scroll-mt-28 md:mt-16">
            <h3 className="text-[clamp(1.8rem,4vw,2.8rem)] font-normal leading-tight">{EFFECTS_COPY.title}</h3>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-hb-off-white/80 md:text-lg">{EFFECTS_COPY.intro}</p>
            <div className="mt-7 grid gap-4 md:grid-cols-2 md:gap-6">
              {EFFECTS_COPY.drinks.map(drink => (
                <article key={drink.id} aria-labelledby={drink.id} className="border border-hb-gold/25 bg-hb-black p-6 md:p-8">
                  <h4 id={drink.id} className="font-body text-sm font-semibold text-hb-gold">{drink.name}</h4>
                  <p className="mt-2 font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight">{drink.feel}</p>
                  <p className="mt-4 text-base leading-relaxed text-hb-off-white/80">{drink.body}</p>
                  {'servings' in drink && (
                    <dl className="mt-5 grid gap-4 border-t border-hb-gold/25 pt-5 sm:grid-cols-2 sm:gap-6">
                      {drink.servings.map(serving => (
                        <div key={serving.label}>
                          <dt className="text-sm font-semibold text-hb-off-white">{serving.label}</dt>
                          <dd className="mt-1 text-base leading-relaxed text-hb-off-white/80">{serving.feel}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </article>
              ))}
            </div>
            <p className="mt-5 text-sm text-hb-off-white/70">{EFFECTS_COPY.note}</p>
          </div>

          <Link href="/menu" className="btn-outline mt-8">View the menu</Link>
        </div>
      </section>

      <section id="locations" className="container-hb section-padding-sm" aria-labelledby="about-location-heading">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <div>
            <p className="eyebrow">Visit the lounge</p>
            <h2 id="about-location-heading" className="text-display-md font-normal">Fort Lauderdale</h2>
            <p className="mt-3 text-base text-hb-off-white/80">{FORT_LAUDERDALE.address.full}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/locations" className="btn-gold">See opening hours</Link>
            <a href={FORT_LAUDERDALE.googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Get directions <span aria-hidden="true" className="link-arrow" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
