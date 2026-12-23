import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BRAND } from '@/lib/constants'
import { FORT_LAUDERDALE } from '@/lib/locations'
import {
  DELIVERY_DISCLAIMER,
  DELIVERY_LINKS,
  ORDER_PATH,
  TOAST_DELIVERY_COPY,
  getToastOnlineOrderingUrl,
} from '@/lib/ordering'

export const metadata: Metadata = {
  title: 'Order Delivery',
  description:
    'Order delivery from Ascension Kava Bar & Lounge in Fort Lauderdale through Toast Online Ordering, DoorDash, or Uber Eats.',
  alternates: { canonical: ORDER_PATH },
}

const ORDER_PHOTOS = [
  {
    src: '/images/menu/items/passionfruit-24oz.webp',
    alt: 'Passionfruit tea in an Ascension cup on the bar',
  },
  {
    src: '/images/menu/items/blue-razz-24oz.webp',
    alt: 'Blue Razz tea in an Ascension cup on the bar',
  },
  {
    src: '/images/lounge/tea-pour.jpg',
    alt: 'Tea being poured into a cup at the Ascension bar',
  },
] as const

export default function OrderPage() {
  const toastOrderingUrl = getToastOnlineOrderingUrl()

  return (
    <main id="main-content" tabIndex={-1} className="venue-inner venue-inner--order">
      <section
        aria-labelledby="order-heading"
        className="venue-masthead border-b border-hb-gold/20 bg-hb-black-2 bg-[radial-gradient(ellipse_at_top_right,#291e2b,transparent_65%)] pb-14 pt-28 md:pb-20 md:pt-36 lg:pb-28"
      >
        <div className="container-hb grid items-start gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] md:items-center md:gap-12 lg:gap-20">
          <div>
            <p className="eyebrow">{FORT_LAUDERDALE.name}</p>
            <h1 id="order-heading" className="text-display-xl font-normal">Order delivery</h1>
            <p className="mt-5 text-base leading-relaxed text-hb-off-white/80 md:text-lg">
              {BRAND.nameFull}<br />
              {FORT_LAUDERDALE.address.street}
            </p>
            <div className="venue-masthead-photo relative mt-8 aspect-[16/11] overflow-hidden md:mt-10 md:aspect-[4/5]">
              <Image
                src="/images/menu/items/mango-24oz.webp"
                alt="Mango tea in an Ascension cup on the marble bar"
                fill
                priority
                sizes="(max-width: 767px) 92vw, (max-width: 1023px) 42vw, 520px"
                className="object-cover object-center"
              />
            </div>
          </div>

          <div>
            <div className="order-toast-primary">
              <p className="eyebrow">Toast delivery</p>
              {toastOrderingUrl ? (
                <a
                  href={toastOrderingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Order delivery with Toast (opens in a new tab)"
                  className="btn-gold order-toast-cta"
                >
                  Order Delivery <span aria-hidden="true" className="link-arrow" />
                </a>
              ) : (
                <p className="btn-gold order-toast-cta" aria-disabled="true">
                  Order Delivery
                </p>
              )}
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-hb-off-white/75">
                {toastOrderingUrl ? TOAST_DELIVERY_COPY.ready : TOAST_DELIVERY_COPY.pending}
              </p>
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-hb-gold">
              Also available on
            </p>
            <ul className="mt-3 grid gap-3" aria-label="Delivery providers">
              {Object.values(DELIVERY_LINKS).map(({ name, href }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Order on ${name} (opens in a new tab)`}
                    className="flex min-h-[5.25rem] items-center justify-between gap-4 border border-hb-gold/35 bg-hb-black px-5 py-4 text-hb-off-white transition-colors hover:border-hb-gold hover:bg-hb-black-3 sm:px-7"
                  >
                    <span className="font-display text-3xl leading-tight sm:text-4xl">{name}</span>
                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-hb-gold">
                      Order <span aria-hidden="true" className="link-arrow" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-hb-off-white/75">{DELIVERY_DISCLAIMER}</p>
            <Link
              href="/menu"
              className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-hb-gold underline underline-offset-4 hover:text-hb-off-white"
            >
              View the in-lounge menu
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-hb-gold/20 py-8 md:py-12" aria-label="Drinks from the Lounge bar">
        <div className="container-hb grid grid-cols-3 gap-2 sm:gap-3 md:gap-4">
          {ORDER_PHOTOS.map(photo => (
            <figure key={photo.src} className="venue-masthead-photo relative aspect-[3/4] overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 767px) 30vw, 28vw"
                className="object-cover object-center"
              />
            </figure>
          ))}
        </div>
      </section>
    </main>
  )
}
