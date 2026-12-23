import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="venue-inner">
      <section className="venue-masthead container-hb" aria-labelledby="not-found-heading">
        <p className="eyebrow">404</p>
        <h1 id="not-found-heading">Page not found</h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-hb-off-white/80">
          That page has moved or no longer exists.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/menu" className="btn-gold">View menu</Link>
          <Link href="/" className="btn-outline">Back to home</Link>
        </div>
      </section>
    </main>
  )
}
