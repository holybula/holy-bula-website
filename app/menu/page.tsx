import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { MENU_CATEGORIES } from '@/lib/menu-data'
import { ORDER_PATH } from '@/lib/ordering'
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
        <div className={'container-hb ' + styles.heroContent}>
          <p className="eyebrow">Fort Lauderdale · In-store menu</p>
          <h1 id="menu-title" className={styles.title}>The menu.</h1>
          <p className={styles.intro}>Kratom teas, Fijian kava, leaf house teas, shots, and the kitchen board.</p>
          <div className={styles.heroActions}>
            <Link href={ORDER_PATH} className="btn-gold">
              Order Delivery <span aria-hidden="true" className="link-arrow" />
            </Link>
            <a href="#lounge-menu-board" className="btn-outline-gold">See the board</a>
          </div>
        </div>
      </section>

      <section id="lounge-menu-board" className={styles.boardSection} aria-labelledby="menu-board-heading">
        <div className="container-hb">
          <h2 id="menu-board-heading" className={styles.boardHeading}>Lounge TV menu</h2>
          <figure className={styles.boardFrame}>
            <Image
              src="/images/menu/main-menu.png"
              alt="Ascension Kava Bar and Lounge Fort Lauderdale TV menu board with kratom teas, Fijian kava, leaf house teas, shots, coffee, shakes, and kitchen items"
              width={3840}
              height={2160}
              priority
              sizes="(max-width: 1328px) 100vw, 1328px"
              className={styles.boardImage}
            />
          </figure>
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
        <div className={styles.utilities}>
          <Link href="/events#happy-hour">Happy hour specials <span aria-hidden="true" className="link-arrow" /></Link>
          <Link href="/menu/print">Printable menu <span aria-hidden="true" className="link-arrow" /></Link>
        </div>
        <MenuSections />
      </div>
    </main>
  )
}
