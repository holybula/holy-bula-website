import Link from 'next/link'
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

          <div className="kava-kratom-effects mt-12 border-t border-hb-gold/20 pt-10" aria-labelledby="kava-kratom-effects-heading">
            <p className="eyebrow">Effects</p>
            <h3 id="kava-kratom-effects-heading" className="text-display-sm font-normal">How a serving can feel at the lounge</h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-hb-off-white/80">
              Guests come in for a coffee replacement by day and an easy hang by night. This is the feeling people often come back for.
            </p>
            <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
              <div className="border-t border-hb-gold/40 pt-5">
                <h4 className="text-lg font-semibold text-hb-gold">Kava</h4>
                <p className="mt-2 max-w-md text-base leading-relaxed text-hb-off-white/80">
                  Kava brings calm, grounded relaxation, easy socializing, and a smooth lift in mood. It is a way to unwind without alcohol, and without next-day grogginess.
                </p>
              </div>
              <div className="border-t border-hb-gold/40 pt-5">
                <h4 className="text-lg font-semibold text-hb-gold">Kratom</h4>
                <p className="mt-2 max-w-md text-base leading-relaxed text-hb-off-white/80">
                  Lighter servings are for clean focus, smooth energy without coffee jitters, and productive flow. Richer servings settle into relaxed, mellow evening comfort.
                </p>
              </div>
            </div>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-hb-off-white/60">
              Individual experiences vary by person and serving size.
            </p>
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
