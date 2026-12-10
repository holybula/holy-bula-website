import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { MENU_CATEGORIES } from '@/lib/menu-data'
import { HAPPY_HOUR } from '@/lib/events'
import { ORDER_PATH } from '@/lib/ordering'
import { HAPPY_HOUR_WINDOWS_TEXT } from '@/lib/venue-today'
import MenuSections from '@/components/menu/MenuSections'
import styles from './menu.module.css'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Explore the Fort Lauderdale lounge menu for kava, kratom teas, shakes, coffee, sodas, empanadas, pizza, and sweets.',
  alternates: { canonical: '/menu' },
}

export default function MenuPage() {
  return (
    <main id="main-content" tabIndex={-1} className={styles.menuPage}>
      <section className={styles.hero} aria-labelledby="menu-title">
        <div className={styles.heroMedia} aria-hidden="true">
          <Image
            src="/images/lounge/kava-and-iced-tea.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 767px) 95vw, (max-width: 1023px) 43vw, 455px"
            className={styles.heroImage}
          />
        </div>
        <div className={'container-hb ' + styles.heroContent}>
          <p className="eyebrow">Fort Lauderdale · In-lounge menu</p>
          <h1 id="menu-title" className={styles.title}>The menu.</h1>
          <p className={styles.intro}>Kava, kratom teas, coffee, and something to eat.</p>
          <div className={styles.heroActions}>
            <a href="#menu-categories" className="btn-gold">Browse Menu</a>
            <Link href={ORDER_PATH} className="btn-outline-gold">
              Order Online <span aria-hidden="true" className="link-arrow" />
            </Link>
          </div>
        </div>
      </section>

      <nav id="menu-categories" className={styles.categories} aria-label="Menu categories" tabIndex={-1}>
        <div className="container-hb">
          <ul className={styles.categoryLinks}>
            {MENU_CATEGORIES.map(category => (
              <li key={category.id}>
                <a href={'#' + category.id} className={styles.categoryLink}>{category.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="container-hb">
        <aside className={styles.happyStrip} aria-labelledby="menu-happy-hour">
          <div>
            <p id="menu-happy-hour" className={styles.happyLabel}>Happy hour</p>
            <p className={styles.happyTimes}>Every day {HAPPY_HOUR_WINDOWS_TEXT} · All day {HAPPY_HOUR.allDay}</p>
          </div>
          <ul className={styles.happyOffers} aria-label="Happy hour offers">
            {HAPPY_HOUR.offers.map(offer => (
              <li key={offer.name}><span>{offer.name}</span> <strong>{offer.price}</strong></li>
            ))}
          </ul>
        </aside>
        <div className={styles.utilities}>
          <Link href="/events#happy-hour">Happy hour &amp; weekly events <span aria-hidden="true" className="link-arrow" /></Link>
          <Link href="/menu/print">Printable menu <span aria-hidden="true" className="link-arrow" /></Link>
        </div>
        <MenuSections />
      </div>
    </main>
  )
}
