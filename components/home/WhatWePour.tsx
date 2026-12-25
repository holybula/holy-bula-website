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
            <p className="eyebrow">05 · The menu</p>
            <h2 id="menu-heading" className="text-display-lg">Drinks <em>&amp; bites.</em></h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href={ORDER_PATH} className="btn-gold">Order Delivery</Link>
            <Link href="/menu" className="btn-outline">View Full Menu</Link>
          </div>
        </div>

        <div className="pour-layout">
          <ul className="pour-index" aria-label="Menu categories">
            {MENU_CATEGORIES.map(({ id, name }) => (
              <li key={id}>
                <Link href={'/menu#' + id} className="menu-preview-link">
                  <span>{name}</span>
                  <span aria-hidden="true" className="link-arrow" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="gold-frame pour-lead">
            <Image
              src="/images/menu/items/mango-24oz.webp"
              alt="Mango tea in an Ascension cup on the marble bar"
              fill
              sizes="(max-width: 767px) 90vw, (max-width: 1330px) 38vw, 500px"
              className="slow-zoom object-cover object-center"
            />
          </div>
        </div>

        <div className="pour-photos" aria-label="Drinks and bites from the Lounge bar">
          <figure className="gold-frame">
            <Image
              src="/images/menu/items/blue-razz-24oz.webp"
              alt="Blue razz tea in an Ascension cup on the bar"
              fill
              sizes="(max-width: 767px) 46vw, 22vw"
              className="slow-zoom object-cover"
            />
          </figure>
          <figure className="gold-frame">
            <Image
              src="/images/menu/items/sour-cherry-24oz.webp"
              alt="Sour cherry tea in an Ascension cup on the bar"
              fill
              sizes="(max-width: 767px) 46vw, 22vw"
              className="slow-zoom object-cover"
            />
          </figure>
          <figure className="gold-frame">
            <Image
              src="/images/menu/items/sour-green-apple-24oz.webp"
              alt="Sour green apple tea in an Ascension cup on the bar"
              fill
              sizes="(max-width: 767px) 46vw, 22vw"
              className="slow-zoom object-cover"
            />
          </figure>
          <figure className="gold-frame">
            <Image
              src="/images/menu/items/2-empanadas.webp"
              alt="Two empanadas with dipping sauces on the Lounge bar"
              fill
              sizes="(max-width: 767px) 46vw, 22vw"
              className="slow-zoom object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}
