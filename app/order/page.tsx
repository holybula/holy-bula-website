import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BRAND } from '@/lib/constants'
import { FORT_LAUDERDALE } from '@/lib/locations'
import {
  DELIVERY_DISCLAIMER,
  ORDER_PATH,
  TOAST_DELIVERY_COPY,
  UBER_EATS_URL,
  getToastOnlineOrderingUrl,
} from '@/lib/ordering'

export const metadata: Metadata = {
  title: 'Order Delivery',
  description:
    'Order delivery from Ascension Kava Bar & Lounge in Fort Lauderdale through Toast Online Ordering. Uber Eats is another option.',
  alternates: { canonical: ORDER_PATH },
}

const ORDER_PHOTOS = [
  {
    src: '/images/menu/items/blue-razz-24oz.webp',
    alt: 'Blue razz tea in an Ascension cup on the bar',
  },
  {
    src: '/images/menu/items/sour-cherry-24oz.webp',
    alt: 'Sour cherry tea in an Ascension cup on the bar',
  },
  {
    src: '/images/menu/items/2-empanadas.webp',
    alt: 'Two empanadas with dipping sauces on the Lounge bar',
  },
] as const

export default function OrderPage() {
  const toastOrderingUrl = getToastOnlineOrderingUrl()

  return (
    <main id="main-content" tabIndex={-1} className="venue-inner venue-inner--order">
      <section
        aria-labelledby="order-heading"
        className="venue-masthead border-b border-hb-gold/20 bg-hb-black pb-14 pt-28 md:pb-20 md:pt-36 lg:pb-28"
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

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-hb-off-white/75">{DELIVERY_DISCLAIMER}</p>
            <p className="order-uber-secondary mt-4 max-w-lg text-sm leading-relaxed text-hb-off-white/70">
              Toast is our preferred way to order. Also available:{' '}
              <a
                href={UBER_EATS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on Uber Eats (opens in a new tab)"
              >
                Uber Eats
              </a>
            </p>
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
