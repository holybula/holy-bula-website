export const ORDER_PATH = '/order'

/**
 * Toast Online Ordering Public Link currently used by the website.
 * Until the new Toast location is fully switched over, this is the
 * existing Fort Lauderdale ordering page. Do not change the slug.
 *
 * Pointing the website button at this URL does not turn ordering on.
 * Guests can place orders only after Toast Online Ordering is switched
 * to "Accept online orders" and published.
 */
export const TOAST_ONLINE_ORDERING_URL =
  'https://order.toasttab.com/online/holy-bula-kava-bar-fort-lauderdale-825-north-federal-highway'

export function getToastOnlineOrderingUrl(): string | null {
  const url = TOAST_ONLINE_ORDERING_URL.trim()
  return url.length > 0 ? url : null
}

export const DELIVERY_LINKS = {
  doordash: {
    name: 'DoorDash',
    href: 'https://www.doordash.com/store/ascension-kava-bar-%26-lounge-fort-lauderdale-52910017/',
  },
  uberEats: {
    name: 'Uber Eats',
    href: 'https://www.ubereats.com/store/ascension-kava-bar-%26-lounge/1Zt9OIFoW1mIRIr3vRkKTQ',
  },
} as const

export const DELIVERY_DISCLAIMER =
  'Delivery availability depends on your address. Delivery menus and prices may differ from our in-lounge menu.'

export const TOAST_DELIVERY_COPY = {
  ready:
    'Open the Lounge menu on Toast and choose Delivery. A driver can bring your drinks to you.',
  pending:
    'Toast delivery will be the main way to order from our menu. The public ordering link is not connected on this site yet. Use DoorDash or Uber Eats below until it is.',
} as const
