'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import styles from '@/app/menu/menu.module.css'

export default function MenuBoard() {
  const [loaded, setLoaded] = useState(false)

  return (
    <section id="lounge-menu-board" className={styles.boardSection} aria-labelledby="menu-board-heading">
      <h2 id="menu-board-heading" className={styles.boardHeading}>Lounge TV menu</h2>
      <div className={styles.boardActions}>
        <button
          type="button"
          className="btn-outline"
          aria-expanded={loaded}
          aria-controls="lounge-menu-board-image"
          onClick={() => setLoaded(true)}
        >
          View full menu board
        </button>
        <Link href="/menu/print" className="btn-outline">Print menu</Link>
      </div>
      {loaded && (
        <figure id="lounge-menu-board-image" className={styles.boardFrame}>
          <Image
            src="/images/menu/main-menu.png"
            alt="Ascension Lounge Fort Lauderdale TV menu board with teas, coffee, shakes, and kitchen items"
            width={3840}
            height={2160}
            loading="lazy"
            sizes="(max-width: 1328px) 100vw, 1328px"
            className={styles.boardImage}
          />
        </figure>
      )}
      <noscript>
        <figure className={styles.boardFrame}>
          <img
            src="/images/menu/main-menu.png"
            alt="Ascension Lounge Fort Lauderdale TV menu board with teas, coffee, shakes, and kitchen items"
            width={3840}
            height={2160}
            className={styles.boardImage}
          />
        </figure>
      </noscript>
    </section>
  )
}
