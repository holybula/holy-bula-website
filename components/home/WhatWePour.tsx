import Image from 'next/image'
import Link from 'next/link'
import { MENU_CATEGORIES } from '@/lib/menu-data'
import { ORDER_PATH } from '@/lib/ordering'

export default function WhatWePour() {
  return (
    <section id="menu" className="border-y border-white/10 bg-hb-black-2 section-padding" aria-labelledby="menu-heading">
      <div className="container-hb">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5 md:mb-11">
          <div>
            <p className="eyebrow">Fort Lauderdale</p>
            <h2 id="menu-heading" className="text-display-lg">Drinks &amp; bites.</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href={ORDER_PATH} className="btn-gold">Order Delivery</Link>
            <Link href="/menu" className="btn-outline">View Full Menu</Link>
          </div>
        </div>

        <div className="pour-layout overflow-hidden border border-white/10 bg-hb-black">
          <ul className="grid grid-cols-2 self-center px-4 py-2 sm:px-6 sm:py-4 lg:px-9" aria-label="Menu categories">
            {MENU_CATEGORIES.map(({ id, name }) => (
              <li key={id} className="border-b border-white/10 [&:nth-last-child(-n+2)]:border-b-0">
                <Link href={'/menu#' + id} className="menu-preview-link">
                  <span>{name}</span>
                  <span aria-hidden="true" className="link-arrow" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="relative aspect-[7/5] min-w-0 overflow-hidden border-t border-white/10 bg-hb-black-3 md:aspect-auto md:min-h-72 md:border-l md:border-t-0">
            <Image
              src="/images/menu/items/mango-24oz.webp"
              alt="Mango tea in an Ascension cup on the marble bar"
              fill
              sizes="(max-width: 767px) 90vw, (max-width: 1330px) 38vw, 500px"
              className="object-cover object-center"
            />
          </div>
        </div>

        <div className="pour-photos" aria-label="Drinks and bites from the Lounge bar">
          <figure>
            <Image
              src="/images/menu/items/blue-razz-24oz.webp"
              alt="Blue razz tea in an Ascension cup on the bar"
              fill
              sizes="(max-width: 767px) 46vw, 22vw"
            />
          </figure>
          <figure>
            <Image
              src="/images/menu/items/sour-cherry-24oz.webp"
              alt="Sour cherry tea in an Ascension cup on the bar"
              fill
              sizes="(max-width: 767px) 46vw, 22vw"
            />
          </figure>
          <figure>
            <Image
              src="/images/lounge/santi/guest-aiming-at-cue-ball.webp"
              alt="Guest aiming at the cue ball in front of the Ascension Lounge sign"
              fill
              sizes="(max-width: 767px) 46vw, 22vw"
            />
          </figure>
          <figure>
            <Image
              src="/images/menu/items/2-empanadas.webp"
              alt="Two empanadas with dipping sauces on the Lounge bar"
              fill
              sizes="(max-width: 767px) 46vw, 22vw"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}
