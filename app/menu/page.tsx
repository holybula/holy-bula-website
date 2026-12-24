import type { Metadata } from 'next'
import Link from 'next/link'
import { MENU_CATEGORIES } from '@/lib/menu-data'
import { ORDER_PATH } from '@/lib/ordering'
import MenuBoard from '@/components/menu/MenuBoard'
import MenuScrollOffset from '@/components/menu/MenuScrollOffset'
import MenuSections from '@/components/menu/MenuSections'
import styles from './menu.module.css'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Drinks and bites at Ascension Lounge in Fort Lauderdale. See in-lounge prices, sizes, and extras.',
  alternates: { canonical: '/menu' },
}

const [firstCategory, ...remainingCategories] = MENU_CATEGORIES

export default function MenuPage() {
  return (
    <main id="main-content" tabIndex={-1} className={`${styles.menuPage} lounge-menu-page`}>
      <MenuScrollOffset />
      <section className={styles.hero} aria-labelledby="menu-title">
        <div className={'container-hb ' + styles.heroContent}>
          <h1 id="menu-title" className={styles.title}>Drinks &amp; bites</h1>
          <p className={styles.kicker}>Fort Lauderdale · In-lounge prices</p>
          <p className={styles.intro}>Choose a drink and size. See available extras below each drink.</p>
          <p className={styles.headerLinks}>
            <Link href="/events#happy-hour">Happy hour prices</Link>
            <span aria-hidden="true"> · </span>
            <Link href={ORDER_PATH}>Order delivery</Link>
          </p>
          <p className={styles.deliveryNote}>Delivery prices and availability may vary.</p>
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
        {firstCategory && <MenuSections categories={[firstCategory]} />}
        <MenuBoard />
        {remainingCategories.length > 0 && <MenuSections categories={remainingCategories} />}
      </div>
    </main>
  )
}
