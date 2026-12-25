import Link from 'next/link'
import Stars from '@/components/shared/Stars'
import { FORT_LAUDERDALE } from '@/lib/locations'
import { FEATURED_REVIEW, GOOGLE_RATING, GUEST_REVIEWS, REVIEW_HEADLINE, type GuestReview } from '@/lib/reviews'

function Quote({ review, featured = false }: { review: GuestReview; featured?: boolean }) {
  return (
    <figure className={featured ? 'review-quote review-quote--featured rise' : 'review-quote'}>
      <span className="review-mark" aria-hidden="true">“</span>
      <Stars rating={review.rating} />
      <blockquote>{review.text}</blockquote>
      <figcaption>{review.name} <span>· via Google · {review.date}</span></figcaption>
    </figure>
  )
}

export default function ReviewsSection({ pageMode = false }: { pageMode?: boolean }) {
  return (
    <section id="reviews" className="lounge-reviews" aria-labelledby="guest-reviews-heading">
      <div className="container-hb">
        <div className="reviews-lockup rise">
          <div>
            <p className="eyebrow">{pageMode ? '' : '02 · '}5-star reviews from our guests</p>
            <h2 id="guest-reviews-heading">“{REVIEW_HEADLINE.text}”</h2>
            <p className="reviews-headline-by">{REVIEW_HEADLINE.name} · via Google</p>
          </div>
          <div className="reviews-score">
            <p className="reviews-score-number">{GOOGLE_RATING.value}</p>
            <div>
              <Stars rating={GOOGLE_RATING.value} />
              <p>{GOOGLE_RATING.count} Google reviews</p>
            </div>
          </div>
        </div>

        <Quote review={FEATURED_REVIEW} featured />
        {/* Focusable so keyboard users can scroll the row on phones. */}
        <div className="reviews-grid" role="region" aria-label="More guest reviews" tabIndex={0}>
          {GUEST_REVIEWS.map(review => <Quote key={review.name} review={review} />)}
        </div>

        <div className="reviews-actions">
          <a href={FORT_LAUDERDALE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
            Read all reviews on Google
          </a>
          {!pageMode && <Link href="/reviews" className="btn-outline">More reviews</Link>}
        </div>
      </div>
    </section>
  )
}
