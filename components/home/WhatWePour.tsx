import Image from 'next/image'
import Link from 'next/link'
import { MENU_CATEGORIES, type MenuCategory } from '@/lib/menu-data'
import { ORDER_PATH } from '@/lib/ordering'

/** Lowest in-lounge price in a category, straight from lib/menu-data. */
function startingPrice(category: MenuCategory): number | null {
  const prices = category.items.flatMap(item =>
    item.price != null ? [item.price] : (item.sizes ?? []).map(size => size.price),
  )
  return prices.length ? Math.min(...prices) : null
}

function formatPrice(price: number) {
  return '$' + price.toFixed(2)
}

export default function WhatWePour() {
  return (
    <section id="menu" className="pour" aria-labelledby="menu-heading">
      <div className="pour-media">
        <Image
          src="/images/lounge/drinks-and-bites.webp"
          alt="A shell of kava, a blue iced tea and empanadas on the Ascension bar"
          fill
          sizes="(max-width: 899px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="pour-body">
        <p className="eyebrow">The menu</p>
        <h2 id="menu-heading" className="pour-title">Drinks <em>&amp;</em> bites.</h2>
        <p className="pour-copy">Kava by the shell, kratom teas, coffee, shakes and something to eat.</p>

        <ul className="pour-list" aria-label="Menu categories with starting prices">
          {MENU_CATEGORIES.map(category => {
            const from = startingPrice(category)
            return (
              <li key={category.id}>
                <Link href={'/menu#' + category.id} className="pour-row">
                  <span className="pour-name">{category.name}</span>
                  <span className="pour-leader" aria-hidden="true" />
                  {from != null && <span className="pour-price"><small>from</small> {formatPrice(from)}</span>}
                </Link>
              </li>
            )
          })}
        </ul>
        <p className="pour-fine">In-lounge prices. Delivery menus and prices may differ.</p>

        <div className="pour-actions">
          <Link href="/menu" className="btn-gold">View full menu</Link>
          <Link href={ORDER_PATH} className="btn-outline">Order delivery</Link>
        </div>
      </div>
    </section>
  )
}
